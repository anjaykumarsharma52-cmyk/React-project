import React, { useState, useEffect } from "react";

function StopWatch() {

  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {

    let interval;

    if (running) {
      interval = setInterval(() => {
        setTime(prevTime => prevTime + 1);
      }, 1000);
    }

    return () => clearInterval(interval);

  }, [running]);

  const containerStyle = {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "column",
    background: "linear-gradient(135deg,#1e3c72,#2a5298)",
    color: "white",
    fontFamily: "Arial"
  };

  const timeStyle = {
    fontSize: "50px",
    marginBottom: "30px"
  };

  const buttonStyle = {
    padding: "10px 20px",
    margin: "10px",
    fontSize: "16px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer"
  };

  return (
    <div style={containerStyle}>

      <h1>⏱ React StopWatch</h1>

      <div style={timeStyle}>
        {time} sec
      </div>

      <div>
        <button
          style={{ ...buttonStyle, background: "green", color: "white" }}
          onClick={() => setRunning(true)}
        >
          Start
        </button>

        <button
          style={{ ...buttonStyle, background: "red", color: "white" }}
          onClick={() => setRunning(false)}
        >
          Stop
        </button>

        <button
          style={{ ...buttonStyle, background: "orange", color: "white" }}
          onClick={() => setTime(0)}
        >
          Reset
        </button>
      </div>

    </div>
  );
}

export default StopWatch;