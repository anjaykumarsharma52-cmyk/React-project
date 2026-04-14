import React, { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  const containerStyle = {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #667eea, #764ba2)"
  };

  const counterBox = {
    background: "white",
    padding: "40px",
    borderRadius: "15px",
    textAlign: "center",
    boxShadow: "0 10px 25px rgba(0,0,0,0.2)"
  };

  const buttonStyle = {
    margin: "10px",
    padding: "10px 20px",
    fontSize: "16px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer"
  };

  return (
    <div style={containerStyle}>
      <div style={counterBox}>
        <h1>React Counter</h1>
        <h2>{count}</h2>

        <button
          style={{ ...buttonStyle, background: "#4CAF50", color: "white" }}
          onClick={() => setCount(count + 1)}
        >
          Increase
        </button>

        <button
          style={{ ...buttonStyle, background: "#f44336", color: "white" }}
          onClick={() => setCount(count - 1)}
        >
          Decrease
        </button>

        <button
          style={{ ...buttonStyle, background: "#2196F3", color: "white" }}
          onClick={() => setCount(0)}
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default Counter;