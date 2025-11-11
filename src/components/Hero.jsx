function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-purple-600 to-blue-700 pt-40 pb-28 text-white">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-14 items-center">

        {/* LEFT */}
        <div className="relative z-10">
          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
            Crack <span className="text-yellow-300">Frontend Interviews</span><br />
            in Just <span className="text-yellow-400 underline decoration-4">30 Days</span>
          </h1>

          <p className="mt-6 text-lg opacity-90 leading-relaxed max-w-xl">
            Upgrade your career with <b>industry-tested interview kits</b> crafted by engineers from
            <span className="font-semibold text-yellow-200"> Google, Amazon, Microsoft, Swiggy, Zomato</span>.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href="#pricing" className="bg-yellow-400 text-gray-900 px-8 py-3 rounded-xl font-bold shadow-xl hover:bg-yellow-300">
              Get Instant Access →
            </a>
            <a href="#topics" className="bg-white/20 backdrop-blur-md px-8 py-3 rounded-xl font-semibold hover:bg-white/30">
              Explore Topics
            </a>
          </div>

          {/* Stats */}
          <div className="mt-10 flex items-center gap-8">
            <div>
              <h3 className="text-4xl font-extrabold text-yellow-300">12K+</h3>
              <p className="opacity-80">Developers Trained</p>
            </div>
            <div>
              <h3 className="text-4xl font-extrabold text-green-300">97%</h3>
              <p className="opacity-80">Success Rate</p>
            </div>
            <div>
              <h3 className="text-4xl font-extrabold text-pink-300">500+</h3>
              <p className="opacity-80">Real Questions</p>
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="relative">
          <div className="absolute -top-10 -right-10 w-72 h-72 bg-pink-500/40 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-10 -left-10 w-72 h-72 bg-yellow-400/40 rounded-full blur-3xl"></div>

          <div className="relative bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl p-8 rounded-3xl text-white">
            <h3 className="text-2xl font-bold mb-4">Your Personalized Roadmap</h3>

            <div className="bg-black/40 text-green-300 font-mono p-5 rounded-xl text-sm shadow-inner">
              <p><span className="text-blue-300">const</span> roadmap = {"{"}</p>
              <p className="ml-6">js: <span className="text-yellow-200">"500+ Q&A"</span>,</p>
              <p className="ml-6">react: <span className="text-yellow-200">"300+ Patterns"</span>,</p>
              <p className="ml-6">machineCoding: <span className="text-yellow-200">"Mini Projects"</span>,</p>
              <p className="ml-6">successRate: <span className="text-green-400">"97%"</span></p>
              <p>{"}"}</p>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-4 text-center">
              <div className="bg-white/20 p-3 rounded-xl font-bold text-xl">JS</div>
              <div className="bg-white/20 p-3 rounded-xl font-bold text-xl">React</div>
              <div className="bg-white/20 p-3 rounded-xl font-bold text-xl">DSA</div>
            </div>

            <p className="mt-6 text-center opacity-90">
              Trusted by <span className="font-bold">5,000+ placed developers</span>
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero;
