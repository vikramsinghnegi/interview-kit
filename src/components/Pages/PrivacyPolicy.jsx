import React from "react";
import { motion } from "framer-motion";

function PrivacyPolicy() {
  return (
    <section className="bg-gradient-to-from-white to-gray-50 py-24">
      <div className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-extrabold text-gray-900 mb-4">
            Privacy <span className="text-blue-600">Policy</span>
          </h1>
          <p className="text-gray-500 text-lg">
            Last updated: <strong>November 2025</strong>
          </p>
        </motion.div>

        {/* Policy Content */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="bg-white rounded-3xl shadow-xl p-10 md:p-14 border border-gray-100"
        >
          <p className="text-gray-700 leading-relaxed mb-8">
            At <strong className="text-gray-900">GeekyFrontend</strong>, your
            privacy is our top priority. This policy explains how we collect,
            use, and safeguard your information when you use our website and
            purchase our interview kits.
          </p>

          <div className="space-y-10 text-gray-700 leading-relaxed">
            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-2">
                1. Information We Collect
              </h2>
              <p>
                We may collect your name, email, and payment details when you
                make a purchase or subscribe to updates. We only gather
                information necessary to provide and improve our services.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-2">
                2. How We Use Your Data
              </h2>
              <p>
                Your data helps us process payments, deliver your interview kit,
                improve our materials, and notify you of new content or offers.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-2">
                3. Data Security
              </h2>
              <p>
                We use SSL encryption, secure servers, and trusted payment
                gateways to keep your personal and financial information safe.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-2">
                4. Cookies
              </h2>
              <p>
                We use cookies to enhance your experience and analyze traffic
                trends. You can disable cookies through your browser settings.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-2">
                5. Contact Us
              </h2>
              <p>
                For questions or privacy-related requests, reach out at{" "}
                <a
                  href="mailto:support@geekyfrontend.com"
                  className="text-blue-600 font-semibold hover:underline"
                >
                  support@geekyfrontend.com
                </a>
                .
              </p>
            </div>
          </div>
        </motion.div>

        {/* Footer line */}
        <div className="text-center text-gray-500 text-sm mt-10">
          © 2025 GeekyFrontend. All rights reserved.
        </div>
      </div>
    </section>
  );
}

export default PrivacyPolicy;
