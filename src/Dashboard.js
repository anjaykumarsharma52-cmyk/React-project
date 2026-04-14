import React, { useState } from "react";

import SmartWatch from "./components/SmartWatch";
import AuthSection from "./components/AuthSection";
import Todolist from "./components/Todolist";
import StudentInfo from "./components/StudentInfo";
import WeatherApp from "./components/WeatherApp";
import Calculator from "./components/Calculator";
import Palindrome from "./components/Palindrome";
import Counter from "./components/Counter";
import Stopwatch from "./components/StopWatch";
import Armstrong from "./components/Armstrong";

// ✅ IMPORT YOUR PORTFOLIO PAGE
import Portfolio from "./components/Portfolio";

export default function Dashboard() {
  const [activeApp, setActiveApp] = useState(null);
  const [darkMode, setDarkMode] = useState(true);

  const apps = [
    { key: "watch", label: "Smart Watch", icon: "⌚", comp: <SmartWatch /> },
    { key: "auth", label: "Authentication", icon: "🔐", comp: <AuthSection /> },
    { key: "todo", label: "Todo App", icon: "📝", comp: <Todolist /> },
    { key: "student", label: "Student Info", icon: "🎓", comp: <StudentInfo /> },
    { key: "weather", label: "Weather App", icon: "🌦️", comp: <WeatherApp /> },
    { key: "calc", label: "Calculator", icon: "🧮", comp: <Calculator /> },
    { key: "pal", label: "Palindrome", icon: "🔄", comp: <Palindrome /> },
    { key: "counter", label: "Counter", icon: "🔢", comp: <Counter /> },
    { key: "stopwatch", label: "Stopwatch", icon: "⏱️", comp: <Stopwatch /> },
    { key: "armstrong", label: "Armstrong", icon: "💪", comp: <Armstrong /> },

    // 🔥 NEW PORTFOLIO BUTTON
    { key: "portfolio", label: "My Portfolio", icon: "💼", comp: <Portfolio /> },
  ];

  const active = apps.find((a) => a.key === activeApp);

  return (
    <div className="min-h-screen px-6 py-8 bg-black text-white">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-3xl font-bold">ANJAY SHARMA</h1>

        <button
          onClick={() => setDarkMode(!darkMode)}
          className="px-4 py-2 rounded-full bg-white text-black"
        >
          Toggle Mode
        </button>
      </div>

      {/* HOME SCREEN */}
      {!activeApp && (
        <>
          <div className="text-center mb-10">
            <h2 className="text-5xl font-bold mb-3">
              Hi 👋 I'm Anjay Web Developer
            </h2>
            <p className="text-gray-400 text-lg">
              I build modern, interactive web applications 🚀
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {apps.map((app) => (
              <div
                key={app.key}
                onClick={() => setActiveApp(app.key)}
                className="p-6 rounded-3xl text-center shadow-xl bg-white/10 backdrop-blur-xl border border-white/20 hover:scale-105 transition cursor-pointer"
              >
                <div className="text-5xl mb-2">{app.icon}</div>
                <div className="font-semibold">{app.label}</div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* APP OPEN VIEW */}
      {activeApp && active && (
        <div className="max-w-5xl mx-auto relative mt-6">

          <div className="relative rounded-3xl shadow-xl p-6 bg-white/10 backdrop-blur-xl border border-white/20">

            {/* ❌ CLOSE BUTTON */}
            <button
              onClick={() => setActiveApp(null)}
              className="absolute top-3 right-3 w-11 h-11 flex items-center justify-center
                         bg-red-500 text-white text-xl rounded-full
                         hover:scale-110 transition"
            >
              ✖
            </button>

            {/* APP CONTENT */}
            <div className="mt-6">{active.comp}</div>

          </div>
        </div>
      )}

      {/* FOOTER */}
      <div className="text-center mt-12 text-sm text-gray-500">
        🚀 Portfolio built with React | Made with <em>Anjay Sharma</em>
      </div>

    </div>
  );
}