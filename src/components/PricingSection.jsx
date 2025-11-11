import React, { useState, useEffect } from "react";

// ✅ Load Razorpay Script Once
const loadRazorpay = () => {
  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

const PricingSection = () => {
  const [showPopup, setShowPopup] = useState(false);
  const [selectedKit, setSelectedKit] = useState(null);

  const openPopup = (kit) => {
    if (kit.id === 3) return; // Coming soon kit
    setSelectedKit(kit);
    setShowPopup(true);
  };

  const closePopup = () => {
    setSelectedKit(null);
    setShowPopup(false);
  };

  // ✅ Kits Data
  const kits = [
    {
      id: 1,
      title: "JS Interview Kit",
      price: 49,
      oldPrice: 499,
      save: 450,
      features: [
        "JS Interview prep questions",
        "Tricky JS topics & polyfills",
        "Patterns & SOLID principles",
        "Quick notes & weekly updates",
        "Lifetime access",
      ],
      driveLink:
        "https://drive.google.com/uc?export=download&id=10qDV7INlMt85ZtRjrukCR5vckgMJhgcM",
    },

    {
      id: 2,
      title: "Complete Frontend Kit",
      price: 99,
      oldPrice: 999,
      save: 900,
      features: [
        "JS Interview Kit included",
        "React interview Q&A + patterns",
        "HTML & CSS mastery",
        "DSA + Mini projects",
        "Lifetime access + updates",
      ],
      driveLink: "https://your-second-kit-link.com",
    },

    {
      id: 3,
      title: "Interview Experiences",
      price: 299,
      oldPrice: 2999,
      save: 2700,
      features: [
        "30+ SDE stories",
        "Company-wise breakdowns",
        "Negotiation tips",
        "Real asked questions",
      ],
      driveLink: "",
    },
  ];

  return (
    <>
      <section id="pricing" className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6 text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900">
            Choose Your <span className="text-blue-600">Frontend Interview Kit</span>
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
            Industry-tested kits designed to help you crack JavaScript, React, and frontend interviews.
          </p>
        </div>

        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-10">
          {kits.map((kit) => (
            <div
              key={kit.id}
              className={`relative rounded-3xl p-10 shadow-xl transition-all border
              ${
                kit.id === 2
                  ? "bg-gradient-to-br from-pink-100 to-purple-50 border-purple-300 scale-105 shadow-2xl"
                  : "bg-white border-gray-100 hover:shadow-2xl"
              }`}
            >
              <span className="absolute top-5 left-1/2 -translate-x-1/2 bg-gray-100 text-gray-700 text-sm font-bold px-4 py-1 rounded-full uppercase">
                {kit.id === 1 ? "Foundation" : kit.id === 2 ? "Popular" : "Insider"}
              </span>

              <span className="absolute top-5 right-5 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                -90%
              </span>

              <div className="mt-12">
                <h3 className="text-2xl font-bold">{kit.title}</h3>
                <p className="text-gray-500 mt-1 mb-6">
                  {kit.id === 1
                    ? "Master JavaScript fundamentals"
                    : kit.id === 2
                    ? "Everything you need to succeed"
                    : "Learn from real interviews"}
                </p>

                <p className="text-3xl font-extrabold text-gray-900">
                  ₹{kit.price}{" "}
                  <span className="text-gray-400 text-lg line-through ml-2">
                    ₹{kit.oldPrice}
                  </span>
                </p>
                <p className="text-green-600 mt-1 font-semibold">Save ₹{kit.save}</p>

                <ul className="text-left mt-6 text-gray-700 space-y-2">
                  {kit.features.map((f, i) => (
                    <li key={i}>✅ {f}</li>
                  ))}
                </ul>

                <button
                  disabled={kit.id === 3}
                  onClick={() => openPopup(kit)}
                  className={`mt-8 w-full py-3 rounded-xl font-semibold
                    ${
                      kit.id === 3
                        ? "bg-gray-200 text-gray-600 cursor-not-allowed"
                        : kit.id === 2
                        ? "bg-purple-600 text-white hover:bg-purple-700"
                        : "bg-gray-900 text-white hover:bg-gray-800"
                    }`}
                >
                  {kit.id === 3 ? "Coming Soon" : "Get Instant Access"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {showPopup && selectedKit && (
        <PaymentPopup kit={selectedKit} closePopup={closePopup} />
      )}
    </>
  );
};

export default PricingSection;


//
// ✅ POPUP WITH RAZORPAY INTEGRATION
//

function PaymentPopup({ kit, closePopup }) {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [paid, setPaid] = useState(false);

  // ✅ Razorpay Checkout
  const startRazorpayPayment = async () => {
    if (!email) return alert("Please enter your email");

    const loaded = await loadRazorpay();
    if (!loaded) return alert("Razorpay failed to load");

    const options = {
      key: "rzp_test_ReRODhRHcKDzJy", // <-- ✅ Replace with your Test Key
      amount: kit.price * 100, // paise
      currency: "INR",
      name: "Vikram Singh Kits",
      description: kit.title,
      handler: function (response) {
        // ✅ Payment Success
        setPaid(true);
      },
      prefill: {
        email: email,
        name: name || "User",
      },
      theme: {
        color: "#8b5cf6",
      },
    };

    const payment = new window.Razorpay(options);
    payment.open();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-[999] p-4">
      <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden relative">

        <div className="bg-gradient-to-r from-pink-500 to-purple-600 p-6 text-white relative">
          <button className="absolute right-4 top-4 text-white text-xl" onClick={closePopup}>
            ✖
          </button>

          <h2 className="text-2xl font-bold">Almost There!</h2>
          <p className="opacity-90 text-sm">Complete your purchase</p>

          <div className="mt-4 bg-white/20 p-4 rounded-xl flex justify-between items-center">
            <div>
              <p className="text-sm opacity-95">You're getting</p>
              <h3 className="font-bold">{kit.title}</h3>
            </div>
            <div className="text-right">
              <p className="text-xl font-bold">₹{kit.price}</p>
              <p className="line-through opacity-80">₹{kit.oldPrice}</p>
            </div>
          </div>
        </div>

        <div className="p-6">
          {!paid ? (
            <>
              <label className="block mb-1 font-medium">Email *</label>
              <input
                type="email"
                className="w-full p-3 border rounded-lg mb-4"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

              <label className="block mb-1 font-medium">Name (Optional)</label>
              <input
                type="text"
                className="w-full p-3 border rounded-lg mb-6"
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />

              <div className="flex gap-3">
                <button onClick={closePopup} className="w-1/2 border py-3 rounded-lg font-semibold">
                  Cancel
                </button>

                <button
                  onClick={startRazorpayPayment}
                  className="w-1/2 bg-gradient-to-r from-purple-600 to-pink-500 text-white py-3 rounded-lg font-semibold"
                >
                  Pay ₹{kit.price}
                </button>
              </div>
            </>
          ) : (
            <div className="text-center">
              <h3 className="text-2xl font-bold text-green-600 mb-3">✅ Payment Successful!</h3>

              <p className="text-gray-700 mb-3">Your download link:</p>

              <a
                href={kit.driveLink}
                download
                className="text-purple-600 underline font-semibold"
              >
                👉 Click to Download PDF
              </a>
            </div>
          )}
        </div>

        <p className="text-center text-gray-500 text-sm pb-4">🔒 Secure payment via Razorpay</p>
      </div>
    </div>
  );
}
