import React from "react";
import { FaJs, FaReact, FaBriefcase, FaRocket } from "react-icons/fa";

const Topics = () => {
  const kits = [
    {
      icon: <FaJs className="text-yellow-500 text-5xl mb-4" />,
      tag: "📚 JS Interview Kit",
      title: "Master JavaScript with real interview questions",
      details: ["500+ curated questions", "Company patterns", "Quick revision sheets"],
      btnColor: "bg-gray-900 hover:bg-gray-800",
    },
    {
      icon: <FaRocket className="text-purple-600 text-5xl mb-4" />,
      tag: "🚀 Complete Frontend Kit",
      title: "Everything for frontend engineering roles",
      details: ["JS + React + DSA", "Machine coding", "System design"],
      highlight: "POPULAR",
      btnColor: "bg-purple-600 hover:bg-purple-700",
    },
    {
      icon: <FaBriefcase className="text-blue-600 text-5xl mb-4" />,
      tag: "💼 Interview Experiences",
      title: "Learn from real interview experiences",
      details: ["30+ experiences", "Round breakdown", "Negotiation tips"],
      btnColor: "bg-blue-600 hover:bg-blue-700",
    },
  ];

  return (
    <section id="topics" className="py-24 bg-gradient-to-b from-white to-purple-50">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Explore Our <span className="text-purple-600">Interview Kits</span>
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Build the skills and confidence to crack top frontend interviews with curated questions, projects, and insights.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 mt-16">
          {kits.map((kit) => (
            <div
              key={kit.tag}
              className={`relative bg-white p-10 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 ${
                kit.highlight ? "border-2 border-purple-300 scale-105" : "border border-gray-100"
              }`}
            >
              {kit.highlight && (
                <span className="absolute top-4 left-1/2 -translate-x-1/2 bg-yellow-400 text-black text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                  {kit.highlight}
                </span>
              )}

              <div className="flex flex-col items-center text-center">
                {kit.icon}
                <h3 className="text-lg font-semibold text-gray-800 mt-2">{kit.tag}</h3>
                <p className="text-gray-600 mt-2 mb-4">{kit.title}</p>

                {/* ✅ Left-aligned list with lines */}
                <ul className="mt-4 text-gray-700 space-y-3 text-left  border-purple-200 pl-4 w-full max-w-xs mx-auto">
                  {kit.details.map((d) => (
                    <li key={d} className="flex items-start gap-2">
                      <span>🟡</span>
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>

                <button
                  className={`mt-8 w-full ${kit.btnColor} text-white py-3 rounded-xl font-semibold transition-all`}
                >
                  View Pricing →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Topics;
