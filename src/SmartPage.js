import React, { useState, useEffect } from "react";

function App() {

  const [isLogin, setIsLogin] = useState(true);
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  // Smart Watch (Clock)
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Handle Input
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Submit
  const handleSubmit = (e) => {
    e.preventDefault();
    alert(
      `${isLogin ? "Login" : "Registered"} Successfully!\nEmail: ${formData.email}`
    );
  };

  const container = {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg,#667eea,#764ba2)",
    fontFamily: "Arial"
  };

  const box = {
    background: "white",
    padding: "30px",
    borderRadius: "15px",
    width: "350px",
    textAlign: "center",
    boxShadow: "0 10px 25px rgba(0,0,0,0.2)"
  };

  const inputStyle = {
    width: "90%",
    padding: "10px",
    margin: "10px 0",
    borderRadius: "5px",
    border: "1px solid #ccc"
  };

  const buttonStyle = {
    padding: "10px 20px",
    marginTop: "10px",
    border: "none",
    borderRadius: "5px",
    background: "#667eea",
    color: "white",
    cursor: "pointer"
  };

  const toggleStyle = {
    marginTop: "15px",
    color: "blue",
    cursor: "pointer"
  };

  const clockStyle = {
    fontSize: "20px",
    marginBottom: "15px",
    color: "#333"
  };

  return (
    <div style={container}>
      <div style={box}>

        {/* Smart Watch */}
        <div style={clockStyle}>⏰ {time}</div>

        <h2>{isLogin ? "Login" : "Register"}</h2>

        <form onSubmit={handleSubmit}>

          {!isLogin && (
            <input
              type="text"
              name="name"
              placeholder="Name"
              style={inputStyle}
              onChange={handleChange}
            />
          )}

          <input
            type="email"
            name="email"
            placeholder="Email"
            style={inputStyle}
            onChange={handleChange}
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            style={inputStyle}
            onChange={handleChange}
          />

          <button style={buttonStyle}>
            {isLogin ? "Login" : "Register"}
          </button>

        </form>

        {/* Toggle */}
        <div
          style={toggleStyle}
          onClick={() => setIsLogin(!isLogin)}
        >
          {isLogin
            ? "Don't have an account? Register"
            : "Already have an account? Login"}
        </div>

      </div>
    </div>
  );
}

export default App;