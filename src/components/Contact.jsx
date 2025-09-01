import React, { useState } from "react";
import { Github, Instagram, Mail } from "lucide-react";

export default function Contact({ onNavigate }) {
  const [msg, setMsg] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setMsg("✅ Thanks! We’ll get back to you soon.");
    setTimeout(() => {
      onNavigate("home");
    }, 2000);
  };

  return (
    <section
      className="py-20 text-white relative overflow-hidden"
      id="contact"
    >
      {/* 🎨 THEME BACKGROUND */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-blue-900 via-gray-900 to-black"></div>
      <div className="absolute -top-20 -left-20 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-pink-600/20 rounded-full blur-3xl"></div>

      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
        {/* Contact Form */}
        <form
          onSubmit={handleSubmit}
          className="border rounded-2xl p-8 shadow-xl space-y-5"
          style={{ backgroundColor: "#111827", borderColor: "#374151" }}
        >
          <h2 className="text-3xl font-bold mb-2 text-blue-400">Contact Us</h2>
          <p className="text-gray-400 text-sm mb-6">
            Got questions or suggestions? Drop us a message!
          </p>

          <input
            placeholder="Name"
            className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            style={{
              backgroundColor: "#1f2937",
              borderColor: "#374151",
              color: "white",
            }}
            required
          />
          <input
            type="email"
            placeholder="Email"
            className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            style={{
              backgroundColor: "#1f2937",
              borderColor: "#374151",
              color: "white",
            }}
            required
          />
          <textarea
            placeholder="Message"
            rows={5}
            className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            style={{
              backgroundColor: "#1f2937",
              borderColor: "#374151",
              color: "white",
            }}
            required
          />
          <button
            className="w-full px-6 py-3 font-medium rounded-lg shadow transition hover:bg-blue-700"
            style={{ backgroundColor: "#3B82F6", color: "#fff" }} // 🔵 Blue Button
          >
            Send
          </button>
          {msg && (
            <p className="text-green-400 text-sm font-medium pt-2">{msg}</p>
          )}
        </form>

        {/* Right Side - Image + Social Links */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left relative z-10">
          {/* Add Image */}
          <img
            src="/contact.png"
            alt="Contact Illustration"
            className="w-72 h-72 object-contain mx-auto md:mx-0 mb-6 drop-shadow-lg"
          />

          <h3 className="text-xl font-semibold text-blue-400">Follow Us</h3>
          <p className="mt-2 text-gray-400">
            Stay connected with <span className="text-white">EventSphere</span>
          </p>
          <div className="mt-5 flex flex-col gap-4 text-gray-300">
            <a
              href="#"
              className="flex items-center gap-2 hover:text-blue-400 transition"
            >
              <Github size={20} /> GitHub
            </a>
            <a
              href="#"
              className="flex items-center gap-2 hover:text-blue-400 transition"
            >
              <Instagram size={20} /> Instagram
            </a>
            <a
              href="mailto:eventsphere@email.com"
              className="flex items-center gap-2 hover:text-blue-400 transition"
            >
              <Mail size={20} /> Email
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
