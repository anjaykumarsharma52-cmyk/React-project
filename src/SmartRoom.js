import React, { useState } from "react";

function SmartRoom() {

  const [lightOn, setLightOn] = useState(false);

  const roomStyle = {
    height: "100vh",
    backgroundImage:
      "url(https://images.unsplash.com/photo-1505691938895-1758d7feb511)",
    backgroundSize: "cover",
    backgroundPosition: "center",
    position: "relative",
    transition: "0.5s",
    filter: lightOn ? "brightness(1)" : "brightness(0.2)"
  };

  const switchStyle = {
    position: "absolute",
    right: "50px",
    top: "50%",
    padding: "15px 25px",
    fontSize: "16px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    background: "#444",
    color: "white"
  };

  const chandelierStyle = {
    position: "absolute",
    top: "40px",
    left: "50%",
    transform: "translateX(-50%)",
    width: "150px",
    filter: lightOn ? "drop-shadow(0 0 30px yellow)" : "none",
    transition: "0.5s"
  };

  const lampStyle = {
    position: "absolute",
    bottom: "60px",
    left: "80px",
    width: "120px",
    filter: lightOn ? "drop-shadow(0 0 25px orange)" : "none",
    transition: "0.5s"
  };

  return (
    <div style={roomStyle}>

      <h1 style={{color:"white", textAlign:"center", paddingTop:"20px"}}>
        Smart Room Lighting
      </h1>

      {/* Chandelier */}
      <img
        src="https://cdn-icons-png.flaticon.com/512/3659/3659898.png"
        alt="chandelier"
        style={chandelierStyle}
      />

      {/* Lamp */}
      <img
        src="https://cdn-icons-png.flaticon.com/512/869/869869.png"
        alt="lamp"
        style={lampStyle}
      />

      {/* Wall Switch */}
      <button
        style={switchStyle}
        onClick={() => setLightOn(!lightOn)}
      >
        {lightOn ? "Turn OFF Lights" : "Turn ON Lights"}
      </button>

    </div>
  );
}

export default SmartRoom;