import React from "react";
import { useNavigate } from "react-router-dom";

function Main() {

  const navigate = useNavigate();

  const container = {
    height: "100vh",
    background: "linear-gradient(135deg,#141e30,#243b55)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "Poppins"
  };

  const box = {
    textAlign: "center",
    color: "white"
  };

  const buttonStyle = {
    display: "block",
    width: "250px",
    padding: "15px",
    margin: "15px auto",
    fontSize: "18px",
    border: "none",
    borderRadius: "12px",
    cursor: "pointer",
    background: "linear-gradient(135deg,#00c6ff,#0072ff)",
    color: "white",
    transition: "0.3s"
  };

  return (
    <div style={container}>
      <div style={box}>

        <h1>🚀 My React Projects</h1>
        <p>Select a project to explore</p>

        <button style={buttonStyle} onClick={() => navigate("/todo")}>
          📝 Todo App
        </button>

        <button style={buttonStyle} onClick={() => navigate("/weather")}>
          🌦 Weather App
        </button>

        <button style={buttonStyle} onClick={() => navigate("/students")}>
          🎓 Student Info
        </button>

      </div>
    </div>
  );
}

export default Main;