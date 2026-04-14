import React from "react";
import profilePic from "./assets/profilePic.jpeg";

export default function Portfolio() {
  return (
    <div className="font-sans min-h-screen text-white bg-black">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 py-4 backdrop-blur-lg bg-white/10 border-b border-white/20 sticky top-0 z-50">
        <h1 className="text-xl font-bold tracking-wide">My Portfolio</h1>
        <div className="space-x-6 text-sm">
          <a href="#about" className="hover:text-pink-300">About</a>
          <a href="#skills" className="hover:text-pink-300">Skills</a>
          <a href="#projects" className="hover:text-pink-300">Projects</a>
          <a href="#academic" className="hover:text-pink-300">Academics</a>
          <a href="#contact" className="hover:text-pink-300">Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="text-center py-16 px-6">
        <div className="backdrop-blur-lg bg-white/10 border border-white/20 rounded-3xl p-8 max-w-xl mx-auto shadow-xl">
          <img src={profilePic} alt="profile" />
          <h2 className="text-3xl font-bold">ANJAY SHARMA</h2>
          <p className="text-gray-200">Frontend Developer | React Enthusiast</p>
        </div>
      </section>

      {/* About */}
      <section id="about" className="p-10">
        <div className="backdrop-blur-lg bg-white/10 border border-white/20 rounded-2xl p-6 shadow-lg">
          <h2 className="text-2xl font-semibold mb-4">About Me</h2>
          <p className="text-gray-200">
            I am a passionate developer skilled in building modern web applications
            using React. I love creating clean UI and solving real-world problems.
          </p>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="p-10">
        <div className="backdrop-blur-lg bg-white/10 border border-white/20 rounded-2xl p-6 shadow-lg">
          <h2 className="text-2xl font-semibold mb-4">Technical Skills</h2>
          <ul className="grid grid-cols-2 gap-4">
            {[
              "HTML",
              "CSS",
              "JavaScript",
              "React",
              "Node.js",
              "Git",
            ].map((skill, index) => (
              <li
                key={index}
                className="bg-white/20 px-4 py-2 rounded-lg text-center hover:bg-white/30 transition"
              >
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="p-10">
        <h2 className="text-2xl font-semibold mb-6">Projects</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="backdrop-blur-lg bg-white/10 border border-white/20 p-6 rounded-2xl shadow-lg hover:scale-105 transition"
            >
              <h3 className="font-bold mb-2">Project {item}</h3>
              <p className="text-gray-200">
                Short description of your project.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Academics */}
      <section id="academic" className="p-10">
        <div className="backdrop-blur-lg bg-white/10 border border-white/20 rounded-2xl p-6 shadow-lg">
          <h2 className="text-2xl font-semibold mb-4">Academic Structure</h2>
          <ul className="space-y-2 text-gray-200">
            <li>B.Tech in Computer Science - XYZ University</li>
            <li>12th - ABC School</li>
            <li>10th - DEF School</li>
          </ul>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="p-10">
        <div className="backdrop-blur-lg bg-white/10 border border-white/20 rounded-2xl p-6 shadow-lg">
          <h2 className="text-2xl font-semibold mb-4">Contact</h2>
          <p className="text-gray-200">Email: your@email.com</p>
          <p className="text-gray-200">Phone: +91 1234567890</p>
        </div>
      </section>

      {/* Feedback Form */}
      <section className="p-10">
        <div className="backdrop-blur-lg bg-white/10 border border-white/20 rounded-2xl p-6 shadow-lg max-w-md mx-auto">
          <h2 className="text-2xl font-semibold mb-4">Feedback</h2>
          <form className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Your Name"
              className="p-2 rounded bg-white/20 border border-white/30 placeholder-gray-300"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="p-2 rounded bg-white/20 border border-white/30 placeholder-gray-300"
            />
            <textarea
              placeholder="Your Feedback"
              className="p-2 rounded bg-white/20 border border-white/30 placeholder-gray-300"
            />
            <button className="bg-pink-500 hover:bg-pink-600 text-white p-2 rounded-lg transition">
              Submit
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-6 text-gray-300">
        <p>© 2026 Your Name. All rights reserved.</p>
      </footer>
    </div>
  );
}
