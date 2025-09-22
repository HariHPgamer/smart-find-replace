const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("✅ Backend is running fine!");
});

// Replace API
app.post("/replace", (req, res) => {
  try {
    let { text, findWord, replaceWord, useRegex } = req.body;

    if (!text || !findWord) {
      return res.status(400).json({ error: "Text and findWord are required" });
    }

    let updatedText;

    if (useRegex) {
      // Regex mode
      const regex = new RegExp(findWord, "g");
      updatedText = text.replace(regex, replaceWord || "");
    } else {
      // Normal text replace
      const regex = new RegExp(findWord.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g");
      updatedText = text.replace(regex, replaceWord || "");
    }

    res.json({ updatedText });
  } catch (err) {
    console.error("❌ Error in /replace:", err.message);
    res.status(500).json({ error: "Something went wrong" });
  }
});

// Start server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`✅ Backend running at http://localhost:${PORT}`);
});

