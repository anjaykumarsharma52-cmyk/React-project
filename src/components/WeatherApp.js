import React, { useState } from "react";
import { Search, MapPin, Thermometer, Wind, Droplets } from "lucide-react";

export default function WeatherApp() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const API_KEY = "ead3b9589364bc8c7c3c30f97b198c68"; // 👈 keep your API key here

  const fetchWeather = async (e) => {
    e.preventDefault();
    if (!city) return;

    setLoading(true);
    setError("");

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      if (!res.ok) throw new Error("City not found");

      const data = await res.json();
      setWeather(data);
    } catch (err) {
      setError(err.message);
      setWeather(null);
    }

    setLoading(false);
  };

  return (
    <div className="flex items-center justify-center bg-white p-4 min-h-[400px]">

      {/* Main Card (Smaller) */}
      <div className="w-full max-w-xl bg-gray-100 border rounded-2xl shadow-lg p-4 text-black">

        {/* Search */}
        <form onSubmit={fetchWeather} className="flex gap-2 mb-4">

          <input
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Search city (e.g. Delhi)"
            className="flex-1 p-2 rounded-lg border outline-none focus:ring-2 focus:ring-blue-300"
          />

          <button className="bg-black text-white px-3 rounded-lg flex items-center gap-1 hover:bg-gray-800 transition">
            <Search size={16} /> 
          </button>
        </form>

        {/* Loading */}
        {loading && (
          <p className="text-center text-sm">🌦️ Loading...</p>
        )}

        {/* Error */}
        {error && (
          <p className="text-center text-red-500 text-sm">{error}</p>
        )}

        {/* Weather */}
        {weather && (
          <div className="grid md:grid-cols-2 gap-4">

            {/* LEFT */}
            <div className="bg-white rounded-xl p-4 text-center shadow">

              <h2 className="text-lg font-bold flex justify-center items-center gap-1">
                <MapPin size={16}/> {weather.name}
              </h2>

              <p className="text-gray-500 text-sm mt-1">
                {weather.weather[0].description}
              </p>

              <div className="text-3xl font-bold mt-3 flex justify-center items-center gap-1">
                <Thermometer size={18}/>
                {Math.round(weather.main.temp)}°C
              </div>

              <p className="text-gray-500 text-sm">
                Feels {Math.round(weather.main.feels_like)}°C
              </p>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-2 mt-3 text-xs">

                <div className="bg-gray-100 p-2 rounded-lg">
                  <Droplets size={14}/> 
                  <p>{weather.main.humidity}%</p>
                </div>

                <div className="bg-gray-100 p-2 rounded-lg">
                  <Wind size={14}/> 
                  <p>{weather.wind.speed} m/s</p>
                </div>

              </div>
            </div>

            {/* MAP (Smaller) */}
            <div className="bg-white rounded-xl overflow-hidden shadow h-48">
              <iframe
                title="map"
                width="100%"
                height="100%"
                src={`https://maps.google.com/maps?q=${weather.coord.lat},${weather.coord.lon}&z=12&output=embed`}
              />
            </div>

          </div>
        )}
      </div>
    </div>
  );
}