import React, { useState } from "react";
import {
  FaJs,
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaLayerGroup,
} from "react-icons/fa";

function KitsSection() {
  const [showPopup, setShowPopup] = useState(false);
  const [selectedKit, setSelectedKit] = useState(null);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [paid, setPaid] = useState(false);
  const [loadingPay, setLoadingPay] = useState(false);

  // ✅ Load Razorpay Script only once
  const loadRazorpay = () => {
    return new Promise((resolve) => {
      if (document.getElementById("razorpay-script")) {
        resolve(true);
        return;
      }

      const script = document.createElement("script");
      script.id = "razorpay-script";
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  // ✅ Start Payment
  const handlePayment = async () => {
    if (!email.trim()) return alert("Please enter your email!");

    setLoadingPay(true);

    const loaded = await loadRazorpay();
    if (!loaded) {
      alert("Failed to load Razorpay.");
      setLoadingPay(false);
      return;
    }

    const options = {
      key: "rzp_test_ReRODhRHcKDzJy", // ✅ Your Razorpay Test Key
      amount: selectedKit.price * 100,
      currency: "INR",
      name: "Interview Kits by Vikram",
      description: selectedKit.title,
      handler: function () {
        setPaid(true);
        setLoadingPay(false);
      },
      prefill: {
        name: name || "User",
        email: email,
      },
      theme: {
        color: "#a855f7",
      },
    };

    const payment = new window.Razorpay(options);
    payment.open();
  };

  // ✅ Kits Data
  const kits = [
    {
      icon: <FaJs className="text-yellow-500 text-5xl" />,
      tag: "🔥 Bestseller",
      tagColor: "text-green-600",
      title: "JavaScript Interview Kit",
      enrolled: "2.5k+ enrolled",
      points: [
        "400+ real interview Qs",
        "ES6+, async, closures",
        "Mock tests & solutions",
      ],
      price: 49,
      oldPrice: 499,
      discount: "90% OFF",
      btnColor: "from-yellow-400 to-yellow-500",
      driveLink:
        "https://drive.google.com/uc?export=download&id=10qDV7INlMt85ZtRjrukCR5vckgMJhgcM",
    },

    {
      icon: <FaReact className="text-blue-500 text-5xl" />,
      tag: "⚛️ Framework",
      tagColor: "text-purple-600",
      title: "React.js Interview Kit",
      enrolled: "1.8k+ enrolled",
      points: [
        "Hooks & Context",
        "Real-world projects",
        "Company-level questions",
      ],
      price: 79,
      oldPrice: 799,
      discount: "90% OFF",
      btnColor: "from-blue-500 to-purple-600",
      driveLink: "https://drive.google.com/reactkit",
    },

    {
      icon: <FaHtml5 className="text-orange-500 text-5xl" />,
      tag: "📘 Foundation",
      tagColor: "text-orange-600",
      title: "HTML Interview Kit",
      enrolled: "1.2k+ enrolled",
      points: [
        "200+ HTML questions",
        "Semantic tags",
        "Accessibility concepts",
      ],
      price: 29,
      oldPrice: 299,
      discount: "90% OFF",
      btnColor: "from-orange-400 to-orange-500",
      driveLink: "https://drive.google.com/htmlkit",
    },

    {
      icon: <FaCss3Alt className="text-blue-400 text-5xl" />,
      tag: "🎨 Styling",
      tagColor: "text-blue-500",
      title: "CSS Interview Kit",
      enrolled: "1.6k+ enrolled",
      points: [
        "Flexbox & Grid",
        "Animations",
        "Tricky Questions",
      ],
      price: 39,
      oldPrice: 399,
      discount: "90% OFF",
      btnColor: "from-blue-400 to-indigo-500",
      driveLink: "https://drive.google.com/csskit",
    },

    {
      icon: <FaLayerGroup className="text-yellow-500 text-5xl" />,
      tag: "⭐ Complete Pack",
      tagColor: "text-yellow-600",
      title: "Frontend Complete Kit",
      enrolled: "5.9k+ enrolled",
      points: [
        "JS + React + HTML + CSS",
        "System design",
        "Lifetime access",
      ],
      price: 99,
      oldPrice: 999,
      discount: "90% OFF",
      btnColor: "from-yellow-400 to-yellow-500",
      driveLink: "https://drive.google.com/fullkit",
    },
  ];

  const openPopup = (kit) => {
    setSelectedKit(kit);
    setShowPopup(true);
  };

  const closePopup = () => {
    setShowPopup(false);
    setEmail("");
    setName("");
    setPaid(false);
    setLoadingPay(false);
    setSelectedKit(null);
  };

  return (
    <>
      {/* ✅ Main Kits Section */}
      <section
        id="kits"
        className="py-24 bg-gradient-to-b from-white to-blue-50"
      >
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-10">
            Choose Your <span className="text-blue-600">Path</span>
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {kits.map((kit, i) => (
              <div
                key={i}
                className="bg-white p-8 rounded-2xl shadow-lg hover:-translate-y-2 hover:shadow-2xl transition-all border border-gray-100"
              >
                <div className="flex items-center justify-between">
                  <p className={`text-sm font-semibold ${kit.tagColor}`}>
                    {kit.tag}
                  </p>
                  <span className="text-xs font-bold text-white bg-gradient-to-r from-pink-500 to-red-500 px-2 py-1 rounded-full">
                    {kit.discount}
                  </span>
                </div>

                <div className="flex flex-col items-center mt-5">
                  {kit.icon}
                  <h3 className="text-2xl font-bold mt-3 text-center">
                    {kit.title}
                  </h3>
                  <p className="text-gray-500">{kit.enrolled}</p>
                </div>

                <ul className="mt-5 text-gray-700 space-y-2 border-l-2 border-gray-200 pl-4">
                  {kit.points.map((p, j) => (
                    <li key={j}>✅ {p}</li>
                  ))}
                </ul>

                <p className="text-3xl font-bold mt-6">
                  ₹{kit.price}
                  <span className="text-gray-400 text-lg line-through ml-2">
                    ₹{kit.oldPrice}
                  </span>
                </p>

                <button
                  onClick={() => openPopup(kit)}
                  className={`mt-6 w-full bg-gradient-to-r ${kit.btnColor} text-white py-3 rounded-xl font-bold shadow-md hover:scale-[1.03]`}
                >
                  🚀 Get Access
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ✅ Popup */}
      {showPopup && selectedKit && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-[999] p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl relative overflow-hidden">
            {/* ✅ Header */}
            <div className="bg-gradient-to-r from-pink-500 to-purple-600 p-6 text-white relative">
              <button
                onClick={closePopup}
                className="absolute right-4 top-4 text-xl"
              >
                ✖
              </button>

              <h2 className="text-2xl font-bold">🚀 Almost There!</h2>
              <p className="text-sm opacity-90">Complete your purchase</p>

              <div className="mt-4 bg-white/20 p-4 rounded-xl flex justify-between items-center">
                <p className="text-lg font-bold">{selectedKit.title}</p>
                <p className="text-xl font-bold">₹{selectedKit.price}</p>
              </div>
            </div>

            {/* ✅ Body */}
            <div className="p-6">
              {!paid ? (
                <>
                  <input
                    type="text"
                    placeholder="Enter Your Name"
                    className="w-full p-3 border rounded-lg mb-3"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />

                  <input
                    type="email"
                    placeholder="Enter Your Email"
                    className="w-full p-3 border rounded-lg mb-4"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />

                  <button
                    onClick={handlePayment}
                    disabled={loadingPay}
                    className={`w-full bg-purple-600 text-white py-3 rounded-xl font-bold hover:bg-purple-700 ${
                      loadingPay && "opacity-50 cursor-not-allowed"
                    }`}
                  >
                    {loadingPay ? "Processing..." : `✅ Pay ₹${selectedKit.price}`}
                  </button>
                </>
              ) : (
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-green-600">
                    ✅ Payment Successful!
                  </h3>

                  <a
                    href={selectedKit.driveLink}
                    target="_blank"
                    className="mt-4 inline-block bg-green-600 text-white px-6 py-3 rounded-xl font-bold"
                  >
                    📥 Download Your Kit
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default KitsSection;
