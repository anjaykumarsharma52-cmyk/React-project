import React, { useState, useEffect } from "react";

function SchedulePage() {

  const [time, setTime] = useState(new Date().toLocaleTimeString());
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const addTask = () => {
    if (task.trim() === "") return;
    setTasks([...tasks, task]);
    setTask("");
  };

  const deleteTask = (index) => {
    const newTasks = tasks.filter((t, i) => i !== index);
    setTasks(newTasks);
  };

  const container = {
    height: "100vh",
    background: "linear-gradient(135deg,#0f2027,#203a43,#2c5364)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "Arial",
    color: "white"
  };

  const box = {
    background: "rgba(0,0,0,0.6)",
    padding: "40px",
    borderRadius: "15px",
    width: "400px",
    textAlign: "center",
    boxShadow: "0 0 25px cyan"
  };

  const clockStyle = {
    fontSize: "35px",
    marginBottom: "20px",
    color: "#00ffff"
  };

  const inputStyle = {
    padding: "10px",
    width: "70%",
    borderRadius: "5px",
    border: "none"
  };

  const buttonStyle = {
    padding: "10px 15px",
    marginLeft: "10px",
    background: "cyan",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer"
  };

  return (
    <div style={container}>
      <div style={box}>

        <h1>Tech Scheduler</h1>

        <div style={clockStyle}>
          {time}
        </div>

        <div>
          <input
            type="text"
            placeholder="Add task..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
            style={inputStyle}
          />

          <button onClick={addTask} style={buttonStyle}>
            Add
          </button>
        </div>

        <ul style={{ listStyle: "none", padding: 0, marginTop: "20px" }}>
          {tasks.map((t, index) => (
            <li key={index} style={{ margin: "10px 0" }}>
              {t}
              <button
                onClick={() => deleteTask(index)}
                style={{
                  marginLeft: "10px",
                  background: "red",
                  color: "white",
                  border: "none",
                  borderRadius: "5px",
                  padding: "5px 10px",
                  cursor: "pointer"
                }}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>

      </div>
    </div>
  );
}

export default SchedulePage;