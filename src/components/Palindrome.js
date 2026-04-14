import React, { useState, useEffect } from "react";

export default function Palindrome() {
  const [text, setText] = useState("");
  const [result, setResult] = useState(null);
  const [status, setStatus] = useState(""); // neutral | success | error

  // ✅ restore saved input
  useEffect(() => {
    const saved = localStorage.getItem("pal_text");
    if (saved) setText(saved);
  }, []);

  // ✅ persist input
  useEffect(() => {
    localStorage.setItem("pal_text", text);
  }, [text]);

  const checkPalindrome = () => {
    const cleaned = text.toLowerCase().replace(/[^a-z0-9]/g, "");
    const reversed = cleaned.split("").reverse().join("");

    if (!cleaned) {
      setResult("Please enter a value");
      setStatus("error");
    } else if (cleaned === reversed) {
      setResult("Yes! It's a Palindrome 🎉");
      setStatus("success");
    } else {
      setResult("Not a Palindrome ❌");
      setStatus("error");
    }
  };

  const reset = () => {
    setText("");
    setResult(null);
    setStatus("");
    localStorage.removeItem("pal_text");
  };

  return (
    <div className="flex flex-col items-center justify-center text-white animate-fadeIn">


      {/* CARD */}
      <div className="w-96 bg-white/10 backdrop-blur-2xl border border-white/20 shadow-2xl rounded-3xl p-6 transition-all duration-300 hover:scale-[1.02]">

        {/* INPUT */}
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type something..."
          className="w-full p-3 rounded-xl text-black outline-none focus:ring-4 focus:ring-pink-400 transition"
        />

        {/* BUTTONS */}
        <div className="flex gap-3 mt-4">

          <button
            onClick={checkPalindrome}
            className="flex-1 bg-gradient-to-r from-purple-600 to-pink-500 hover:from-pink-500 hover:to-purple-600 transition text-white font-bold py-2 rounded-xl shadow-lg hover:scale-105"
          >
            Check
          </button>

          <button
            onClick={reset}
            className="flex-1 bg-white/20 hover:bg-white/30 transition text-white font-bold py-2 rounded-xl"
          >
            Reset
          </button>

        </div>

        {/* RESULT */}
        {result && (
          <div
            className={`mt-5 p-3 rounded-xl text-center font-semibold transition-all duration-300
              ${
                status === "success"
                  ? "bg-green-500/30 text-green-200 border border-green-400"
                  : "bg-red-500/30 text-red-200 border border-red-400"
              }
            `}
          >
            {result}
          </div>
        )}

      </div>
    </div>
  );
}