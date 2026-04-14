import React, { useState, useRef } from "react";

export default function Stopwatch() {
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);

  const intervalRef = useRef(null);

  const start = () => {
    if (running) return;

    setRunning(true);
    intervalRef.current = setInterval(() => {
      setTime((prev) => prev + 1);
    }, 1000);
  };

  const stop = () => {
    setRunning(false);
    clearInterval(intervalRef.current);
  };

  const reset = () => {
    setRunning(false);
    clearInterval(intervalRef.current);
    setTime(0);
  };

  const formatTime = (t) => {
    const hrs = String(Math.floor(t / 3600)).padStart(2, "0");
    const mins = String(Math.floor((t % 3600) / 60)).padStart(2, "0");
    const secs = String(t % 60).padStart(2, "0");
    return `${hrs}:${mins}:${secs}`;
  };

  return (
    <div className="flex flex-col items-center text-white animate-fadeIn">

      

      {/* CARD */}
      <div className="w-80 bg-white/20 dark:bg-gray-800/40 backdrop-blur-xl border border-white/30 dark:border-gray-600 rounded-3xl shadow-2xl p-6 text-center">

        {/* TIME DISPLAY */}
        <div className="text-5xl font-bold mb-6 tracking-widest">
          {formatTime(time)}
        </div>

        {/* BUTTONS */}
        <div className="flex gap-3">

          <button
            onClick={start}
            className="flex-1 bg-green-500 hover:bg-green-600 transition py-2 rounded-xl font-bold hover:scale-105"
          >
            Start
          </button>

          <button
            onClick={stop}
            className="flex-1 bg-red-500 hover:bg-red-600 transition py-2 rounded-xl font-bold hover:scale-105"
          >
            Stop
          </button>

        </div>

        {/* RESET */}
        <button
          onClick={reset}
          className="mt-4 w-full bg-white/20 dark:bg-black/40 hover:bg-white/30 transition py-2 rounded-xl font-bold"
        >
          Reset
        </button>

      </div>
    </div>
  );
}