import React, { useState } from "react";

export default function Calculator() {
  const [input, setInput] = useState("");

  const buttons = [
    "7", "8", "9", "/",
    "4", "5", "6", "*",
    "1", "2", "3", "-",
    "0", ".", "=", "+"
  ];

  const handleClick = (value) => {
    if (value === "=") {
      try {
        setInput(eval(input).toString());
      } catch {
        setInput("Error");
      }
    } else {
      setInput(input + value);
    }
  };

  const clearAll = () => setInput("");

  return (
    <div className="flex flex-col items-center text-white">

      
      {/* GLASS CONTAINER */}
      <div className="bg-white/20 backdrop-blur-xl border border-white/30 p-6 rounded-2xl shadow-2xl">

        {/* DISPLAY */}
        <input
          value={input}
          readOnly
          placeholder="0"
          className="w-72 p-3 mb-4 rounded-lg text-black text-right text-xl font-bold outline-none"
        />

        {/* BUTTON GRID */}
        <div className="grid grid-cols-4 gap-3">

          {buttons.map((btn) => (
            <button
              key={btn}
              onClick={() => handleClick(btn)}
              className="bg-white/30 hover:bg-white/50 text-white font-bold p-4 rounded-xl transition transform hover:scale-105"
            >
              {btn}
            </button>
          ))}

          {/* CLEAR BUTTON */}
          <button
            onClick={clearAll}
            className="col-span-4 bg-red-500 hover:bg-red-600 text-white font-bold p-3 rounded-xl mt-2 transition"
          >
            Clear
          </button>

        </div>

      </div>
    </div>
  );
}