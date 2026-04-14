import React, { useState } from "react";

export default function Armstrong() {
  const [num, setNum] = useState("");
  const [result, setResult] = useState("");

  const checkArmstrong = () => {
    const n = num.trim();

    if (!n) {
      setResult("⚠️ Please enter a number");
      return;
    }

    const digits = n.split("").map(Number);
    const power = digits.length;

    const sum = digits.reduce((acc, d) => {
      return acc + Math.pow(d, power);
    }, 0);

    if (sum === Number(n)) {
      setResult("✅ Armstrong Number");
    } else {
      setResult("❌ Not an Armstrong Number");
    }
  };

  return (
    <div className="flex flex-col items-center text-white animate-fadeIn">

      {/* CARD */}
      <div className="w-80 bg-white/20 dark:bg-gray-800/40 backdrop-blur-xl border border-white/30 dark:border-gray-600 rounded-3xl shadow-2xl p-6">

        {/* INPUT */}
        <input
          type="number"
          value={num}
          onChange={(e) => setNum(e.target.value)}
          placeholder="Enter number..."
          className="w-full p-3 rounded-xl text-black outline-none focus:ring-4 focus:ring-purple-400"
        />

        {/* BUTTON */}
        <button
          onClick={checkArmstrong}
          className="w-full mt-4 bg-gradient-to-r from-purple-600 to-pink-500 hover:scale-105 transition text-white font-bold py-2 rounded-xl shadow-lg"
        >
          Check
        </button>

        {/* RESULT */}
        {result && (
          <div className="mt-5 p-3 text-center font-semibold rounded-xl bg-black/30">
            {result}
          </div>
        )}

      </div>
    </div>
  );
}