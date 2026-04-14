import React, { useState, useEffect } from "react";

function SmartAutoRoom() {

  const [lightOn, setLightOn] = useState(false);
  const [time, setTime] = useState(new Date());

  useEffect(() => {

    const timer = setInterval(() => {
      const currentTime = new Date();
      setTime(currentTime);

      const hour = currentTime.getHours();

      // Logic
      if (hour >= 18) {
        setLightOn(true);   // 6 PM ke baad ON
      } else if (hour >= 6) {
        setLightOn(false);  // 6 AM ke baad OFF
      }

    }, 1000);

    return () => clearInterval(timer);

  }, []);

  const roomStyle = {
    height: "100vh",
    backgroundImage:
      "url(https://images.unsplash.com/photo-1505691938895-1758d7feb511)",
    backgroundSize: "cover",
    backgroundPosition: "center",
    transition: "0.5s",
    filter: lightOn ? "brightness(1)" : "brightness(0.3)"
  };

  const textStyle = {
    textAlign: "center",
    color: "white",
    paddingTop: "30px",
    fontSize: "25px"
  };

  return (
    <div style={roomStyle}>

      <h1 style={textStyle}>🏠 Smart Auto Room</h1>

      <h2 style={textStyle}>
        Current Time: {time.toLocaleTimeString()}
      </h2>

      <h2 style={textStyle}>
        Light Status: {lightOn ? "ON 💡" : "OFF 🌙"}
      </h2>

    </div>
  );
}

export default SmartAutoRoom;