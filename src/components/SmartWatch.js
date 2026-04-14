import React, { useState, useEffect } from "react";

export default function SmartWatch() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timerId = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timerId);
  }, []);

  return (
    <div className="flex items-center justify-center bg-white p-4 min-h-[300px]">

      {/* Card (Smaller) */}
      <div className="bg-gray-100 border shadow-lg rounded-2xl p-6 text-center w-full max-w-sm">

        {/* Title */}
        <h2 className="text-lg font-semibold mb-3">⌚ Smart Watch</h2>

        {/* Time */}
        <div className="text-3xl font-mono font-bold tracking-wide text-black">
          {time.toLocaleTimeString("en-US", { hour12: false })}
        </div>

        {/* Date */}
        <div className="mt-3 text-sm text-gray-600">
          {time.toLocaleDateString("en-US", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </div>

        {/* Footer */}
        <div className="mt-3 text-xs text-gray-500">
          Live Time Updates ⚡
        </div>
      </div>
    </div>
  );
}