import React, { useState } from "react";

function TodoApp() {

  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (task.trim() === "") return;

    setTasks([...tasks, { text: task, completed: false }]);
    setTask("");
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  const toggleComplete = (index) => {
    const updated = [...tasks];
    updated[index].completed = !updated[index].completed;
    setTasks(updated);
  };

  const container = {
    height: "100vh",
    background: "linear-gradient(135deg,#1f1c2c,#928dab)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "Poppins"
  };

  const box = {
    background: "rgba(255,255,255,0.15)",
    backdropFilter: "blur(10px)",
    padding: "30px",
    borderRadius: "20px",
    width: "400px",
    color: "white",
    boxShadow: "0 10px 30px rgba(0,0,0,0.3)"
  };

  const inputStyle = {
    width: "65%",
    padding: "10px",
    borderRadius: "10px",
    border: "none",
    outline: "none"
  };

  const buttonStyle = {
    padding: "10px 15px",
    marginLeft: "10px",
    border: "none",
    borderRadius: "10px",
    background: "#00c6ff",
    color: "white",
    cursor: "pointer"
  };

  return (
    <div style={container}>
      <div style={box}>

        <h2 style={{ textAlign: "center" }}>✨ Smart ToDo</h2>

        {/* Input */}
        <div style={{ marginBottom: "20px", display: "flex" }}>
          <input
            type="text"
            placeholder="Add your task..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
            style={inputStyle}
          />
          <button onClick={addTask} style={buttonStyle}>
            Add
          </button>
        </div>

        {/* Task List */}
        <ul style={{ listStyle: "none", padding: 0 }}>
          {tasks.map((t, index) => (
            <li
              key={index}
              style={{
                margin: "10px 0",
                padding: "12px",
                borderRadius: "10px",
                background: "rgba(255,255,255,0.2)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                transition: "0.3s"
              }}
            >

              {/* Checkbox + Text */}
              <div style={{ display: "flex", alignItems: "center" }}>
                <input
                  type="checkbox"
                  checked={t.completed}
                  onChange={() => toggleComplete(index)}
                  style={{ marginRight: "10px", cursor: "pointer" }}
                />

                <span
                  style={{
                    textDecoration: t.completed ? "line-through" : "none",
                    opacity: t.completed ? 0.6 : 1
                  }}
                >
                  {t.text}
                </span>
              </div>

              {/* Delete Button */}
              <button
                onClick={() => deleteTask(index)}
                style={{
                  background: "#ff4d4d",
                  border: "none",
                  borderRadius: "8px",
                  color: "white",
                  padding: "5px 10px",
                  cursor: "pointer"
                }}
              >
                ✖
              </button>

            </li>
          ))}
        </ul>

      </div>
    </div>
  );
}

export default TodoApp;