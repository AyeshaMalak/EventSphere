import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar({ current, onNavigate }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const links = [
    { key: "home", label: "Home" },
    { key: "events", label: "Events" },
    { key: "contact", label: "Contact" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition ${
        scrolled
          ? "bg-gradient-to-r from-blue-800 via-indigo-900 to-black shadow-lg"
          : "bg-gradient-to-r from-blue-700 via-indigo-800 to-black"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 flex justify-between items-center py-3">
        {/* Logo */}
        <h1 className="font-extrabold text-xl text-white tracking-wide">
          Event<span className="text-blue-400">Sphere</span>
        </h1>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-8">
          {links.map((l) => (
            <button
              key={l.key}
              onClick={() => onNavigate(l.key)}
              className={`text-sm font-medium transition ${
                current === l.key
                  ? "text-blue-400"
                  : "text-gray-300 hover:text-blue-400"
              }`}
            >
              {l.label}
            </button>
          ))}
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 rounded-lg text-gray-300"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-black px-4 py-3 space-y-2 border-t border-gray-800">
          {links.map((l) => (
            <button
              key={l.key}
              onClick={() => {
                onNavigate(l.key);
                setOpen(false);
              }}
              className={`block w-full text-left py-2 ${
                current === l.key ? "text-blue-400" : "text-gray-300"
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
