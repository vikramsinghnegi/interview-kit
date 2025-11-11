import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full bg-white shadow-md fixed top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between py-4 px-6">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-bold tracking-tight">
            Geeky<span className="text-blue-600">Frontend</span>
          </h1>

          {/* 🔥 Limited Offer Badge */}
          <span className="text-xs font-semibold bg-linear-to-l from-pink-500 to-yellow-400 text-white px-2 py-1 rounded-full animate-pulse">
            Limited Offer 🎉
          </span>
        </div>

        {/* Desktop Links */}
        <div className="space-x-6 text-lg font-medium hidden md:flex">
          <a href="#kits" className="hover:text-blue-600 transition">Kits</a>
          <a href="#pricing" className="hover:text-blue-600 transition">Pricing</a>
          <a href="#topics" className="hover:text-blue-600 transition">Topics</a>
          <a href="#faq" className="hover:text-blue-600 transition">FAQ</a>
        </div>

        {/* 🟦 Get Started Button */}
        <a
          href="#kits"
          className="hidden md:block bg-linear-to-l from-blue-600 to-purple-600 text-white px-4 py-2 rounded-xl shadow hover:shadow-lg hover:scale-105 transition-all"
        >
          Get Started 🚀
        </a>

        {/* Hamburger Icon (Mobile) */}
        <button
          className="text-2xl text-gray-700 md:hidden"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden fixed top-16 left-0 w-full bg-white shadow-md transform transition-transform duration-300 ${
          isOpen ? "translate-y-0 opacity-100" : "-translate-y-10 opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex flex-col items-center space-y-5 py-6 text-lg font-medium">
          <a href="#kits" className="hover:text-blue-600" onClick={() => setIsOpen(false)}>Kits</a>
          <a href="#pricing" className="hover:text-blue-600" onClick={() => setIsOpen(false)}>Pricing</a>
          <a href="#topics" className="hover:text-blue-600" onClick={() => setIsOpen(false)}>Topics</a>
          <a href="#faq" className="hover:text-blue-600" onClick={() => setIsOpen(false)}>FAQ</a>

          {/* Get Started Button for Mobile */}
          <a
            href="#kits"
            className="bg-gradient-to-from-blue-600 to-purple-600 text-black px-6 py-2 rounded-xl shadow hover:scale-105 transition-all"
            onClick={() => setIsOpen(false)}
          >
            Get Started 🚀
          </a>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
