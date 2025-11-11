import { FaCheckCircle, FaSyncAlt, FaBriefcase, FaUsers, FaRocket } from "react-icons/fa";

function WhyUs() {
  const reasons = [
    {
      icon: <FaCheckCircle className="text-green-400 text-4xl mb-4" />,
      title: "Top-Quality Content",
      desc: "Curated by engineers from FAANG & top startups to ensure real-world relevance.",
    },
    {
      icon: <FaSyncAlt className="text-yellow-300 text-4xl mb-4" />,
      title: "Lifetime Access & Updates",
      desc: "Get continuous updates, new questions, and evolving industry trends for free.",
    },
    {
      icon: <FaBriefcase className="text-pink-400 text-4xl mb-4" />,
      title: "Real Interview Q&A",
      desc: "Practice with authentic interview problems asked at top product companies.",
    },
    {
      icon: <FaUsers className="text-blue-300 text-4xl mb-4" />,
      title: "Trusted by 5000+ Developers",
      desc: "Join a growing learning community of engineers improving together.",
    },
    {
      icon: <FaRocket className="text-purple-300 text-4xl mb-4" />,
      title: "Career-Focused Prep",
      desc: "Each kit is built to accelerate your journey from learner to professional.",
    },
  ];

  return (
    <section className="relative py-24 bg-gradient-to-br from-indigo-700 via-blue-700 to-indigo-900 text-white overflow-hidden">
      {/* Glow background effect */}
      <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-500 via-indigo-600 to-transparent blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-6 text-center">
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
          Why <span className="text-yellow-300">Choose Us?</span>
        </h2>
        <p className="text-indigo-100 text-lg max-w-2xl mx-auto mb-16">
          Learn smarter with expertly crafted interview kits designed for ambitious developers.
        </p>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {reasons.map((r, i) => (
            <div
              key={i}
              className="bg-white/10 backdrop-blur-xl rounded-2xl p-8 hover:bg-white/20 hover:-translate-y-2 transition-all duration-300 shadow-lg border border-white/10"
            >
              <div className="flex flex-col items-center text-center">
                {r.icon}
                <h3 className="text-xl font-semibold mt-2">{r.title}</h3>
                <p className="text-indigo-100 mt-2 text-sm">{r.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyUs;
