import React, { useState, useEffect } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  // ✅ Optional: persist value (keeps state after switching apps)
  useEffect(() => {
    const saved = localStorage.getItem("counter_value");
    if (saved !== null) setCount(Number(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("counter_value", count);
  }, [count]);

  return (
    <div className="flex flex-col items-center justify-center text-white animate-fadeIn">


      {/* CARD */}
      <div className="w-80 bg-white/10 backdrop-blur-2xl border border-white/20 shadow-2xl rounded-3xl p-6 text-center hover:scale-105 transition">

        {/* COUNT DISPLAY */}
        <div className="text-6xl font-bold mb-6 drop-shadow-lg">
          {count}
        </div>

        {/* BUTTONS */}
        <div className="flex gap-3">

          <button
            onClick={() => setCount(count - 1)}
            className="flex-1 bg-red-500/80 hover:bg-red-600 transition py-2 rounded-xl font-bold shadow-lg hover:scale-105"
          >
            - Decrease
          </button>

          <button
            onClick={() => setCount(count + 1)}
            className="flex-1 bg-green-500/80 hover:bg-green-600 transition py-2 rounded-xl font-bold shadow-lg hover:scale-105"
          >
            + Increase
          </button>

        </div>

        {/* RESET */}
        <button
          onClick={() => setCount(0)}
          className="mt-4 w-full bg-white/20 hover:bg-white/30 transition py-2 rounded-xl font-bold"
        >
          Reset
        </button>

      </div>
    </div>
  );
}