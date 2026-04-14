import React, { useState } from "react";

function WeatherApp() {

  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  const API_KEY = "ead3b9589364bc8c7c3c30f97b198c68";

  const getWeather = async () => {
    if (city === "") return;

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

    const response = await fetch(url);
    const data = await response.json();

    setWeather(data);
  };

  const container = {
    minHeight: "100vh",
    background: "linear-gradient(135deg,#4facfe,#00f2fe)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "Arial"
  };

  const box = {
    background: "white",
    padding: "30px",
    borderRadius: "15px",
    textAlign: "center",
    width: "400px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.2)"
  };

  return (
    <div style={container}>
      <div style={box}>

        <h2>🌦 Weather + Map</h2>

        {/* Input */}
        <input
          type="text"
          placeholder="Enter city..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          style={{ padding: "10px", width: "65%" }}
        />

        <button
          onClick={getWeather}
          style={{
            padding: "10px",
            marginLeft: "10px",
            background: "#4facfe",
            color: "white",
            border: "none",
            borderRadius: "5px"
          }}
        >
          Search
        </button>

        {/* Weather Data */}
        {weather && weather.main && (
          <div style={{ marginTop: "20px" }}>

            <h3>📍 {weather.name}, {weather.sys.country}</h3>

            <h1>🌡 {weather.main.temp}°C</h1>

            <p>🌤 {weather.weather[0].description}</p>

            {/* Google Map */}
            <iframe
              title="map"
              width="100%"
              height="250"
              style={{ borderRadius: "10px", marginTop: "15px" }}
              src={`https://maps.google.com/maps?q=${weather.coord.lat},${weather.coord.lon}&z=12&output=embed`}
            ></iframe>

          </div>
        )}

      </div>
    </div>
  );
}

export default WeatherApp;