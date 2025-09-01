import React from "react";

export default function Footer() {
  return (
    <footer className="py-8 bg-gray-950 text-gray-400 text-center border-t border-gray-800">
      <p className="text-sm">
        © {new Date().getFullYear()}{" "}
        <span className="text-blue-400 font-medium">Developed by</span>Ayesha Malak
.
      </p>
    </footer>
  );
}
