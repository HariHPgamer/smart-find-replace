import { useState } from "react";
import Highlighter from "react-highlight-words";

function App() {
  const [text, setText] = useState("");
  const [find, setFind] = useState("");
  const [replace, setReplace] = useState("");
  const [result, setResult] = useState("");
  const [history, setHistory] = useState([]);
  const [redoStack, setRedoStack] = useState([]);

  // Replace first occurrence
  const handleReplaceOne = () => {
    if (!find) return;

    setHistory([...history, result || text]);
    setRedoStack([]);

    const regex = new RegExp(find);
    const updated = (result || text).replace(regex, replace);
    setResult(updated);
  };

  // Replace all occurrences
  const handleReplaceAll = () => {
    if (!find) return;

    setHistory([...history, result || text]);
    setRedoStack([]);

    const regex = new RegExp(find, "g");
    const updated = (result || text).replace(regex, replace);
    setResult(updated);
  };

  // Undo
  const handleUndo = () => {
    if (history.length === 0) return;
    const prev = history.pop();
    setRedoStack([result, ...redoStack]);
    setResult(prev);
    setHistory([...history]);
  };

  // Redo
  const handleRedo = () => {
    if (redoStack.length === 0) return;
    const next = redoStack[0];
    setHistory([...history, result]);
    setResult(next);
    setRedoStack(redoStack.slice(1));
  };

  // Download result
  const handleDownload = () => {
    const blob = new Blob([result || text], { type: "text/plain" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "output.txt";
    link.click();
  };

  return (
    <div style={{ padding: "30px", color: "white", background: "#121212", minHeight: "100vh" }}>
      <h1 style={{ marginBottom: "20px", color: "#FFD700" }}>Smart Find & Replace</h1>

      <textarea
        rows="6"
        cols="60"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter your text here..."
        style={{
          background: "#1e1e1e",
          color: "white",
          padding: "12px",
          border: "1px solid #444",
          borderRadius: "6px",
          width: "100%",
          marginBottom: "15px",
        }}
      />

      <div style={{ marginBottom: "15px" }}>
        <input
          type="text"
          placeholder="Find word"
          value={find}
          onChange={(e) => setFind(e.target.value)}
          style={{ marginRight: "10px", padding: "8px", borderRadius: "4px", border: "1px solid #444" }}
        />
        <input
          type="text"
          placeholder="Replace with"
          value={replace}
          onChange={(e) => setReplace(e.target.value)}
          style={{ marginRight: "10px", padding: "8px", borderRadius: "4px", border: "1px solid #444" }}
        />
      </div>

      <div style={{ marginBottom: "20px" }}>
        <button onClick={handleReplaceOne} style={{ marginRight: "10px", padding: "8px 15px" }}>Replace One</button>
        <button onClick={handleReplaceAll} style={{ marginRight: "10px", padding: "8px 15px" }}>Replace All</button>
        <button onClick={handleUndo} style={{ marginRight: "10px", padding: "8px 15px" }}>Undo</button>
        <button onClick={handleRedo} style={{ marginRight: "10px", padding: "8px 15px" }}>Redo</button>
        <button onClick={handleDownload} style={{ padding: "8px 15px" }}>Download</button>
      </div>

      <h2 style={{ color: "#FFD700" }}>Result:</h2>
      <div
        style={{
          whiteSpace: "pre-wrap",
          padding: 12,
          minHeight: 100,
          border: "1px solid #444",
          borderRadius: "6px",
          background: "#1e1e1e",
        }}
      >
        <Highlighter
          searchWords={[find]}
          autoEscape={true}
          textToHighlight={result || text}
          highlightStyle={{ backgroundColor: "yellow", color: "black", fontWeight: "bold" }}
        />
      </div>
    </div>
  );
}

export default App;





