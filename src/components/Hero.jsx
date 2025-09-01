import React from "react";
import { ArrowRight } from "lucide-react";

export default function Hero({ onExplore, onContact }) {
  return (
    <section className="relative overflow-hidden bg-gray-950 text-white">
      {/* Background Gradient + Glow */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-blue-900 via-gray-900 to-black"></div>
      <div className="absolute -top-20 -left-20 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-pink-600/20 rounded-full blur-3xl"></div>

      <div className="max-w-6xl mx-auto px-6 py-28 text-center relative">
        {/* Heading */}
        <h2 className="text-4xl md:text-6xl font-extrabold leading-tight">
          Welcome to{" "}
          <span className="bg-gradient-to-r from-blue-400 to-pink-500 bg-clip-text text-transparent drop-shadow-lg">
            TechFest 2025
          </span>
        </h2>

        {/* Subheading */}
        <p className="mt-6 text-lg md:text-xl text-gray-300 max-w-2xl mx-auto">
          Join innovators, creators, and leaders at the ultimate festival of technology,
          design, and ideas shaping the future 🚀
        </p>

        {/* Buttons */}
        <div className="mt-12 flex justify-center gap-6">
          <button
            onClick={onExplore}
            className="px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium rounded-2xl shadow-lg hover:from-blue-700 hover:to-indigo-700 transition flex items-center gap-2"
          >
            Explore Events <ArrowRight size={20} />
          </button>
          <button
            onClick={onContact}
            className="px-8 py-3 border border-gray-600 text-gray-200 font-medium rounded-2xl hover:bg-gray-800 hover:border-gray-500 transition"
          >
            Contact Us
          </button>
        </div>
      </div>
    </section>
  );
}
