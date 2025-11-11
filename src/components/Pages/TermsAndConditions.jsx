import React from "react";
import { motion } from "framer-motion";

function TermsAndConditions() {
  return (
    <section className="bg-gradient-to-b from-white to-gray-50 py-24">
      <div className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-extrabold text-gray-900 mb-4">
            Terms & <span className="text-blue-600">Conditions</span>
          </h1>
          <p className="text-gray-500 text-lg">
            Last updated: <strong>November 2025</strong>
          </p>
        </motion.div>

        {/* Content Card */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="bg-white rounded-3xl shadow-xl p-10 md:p-14 border border-gray-100"
        >
          <p className="text-gray-700 leading-relaxed mb-8">
            These <strong className="text-gray-900">Terms & Conditions</strong> (“Terms”) govern your
            use of GeekyFrontend’s products and website. By accessing or purchasing
            our products, you agree to comply with these Terms.
          </p>

          <div className="space-y-10 text-gray-700 leading-relaxed">
            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-2">
                1. Acceptance of Terms
              </h2>
              <p>
                By purchasing or using our products, you agree to these Terms and our
                Privacy Policy. Please read them carefully.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-2">
                2. License & Usage
              </h2>
              <p>
                All interview kits are for personal, educational use only. Redistribution,
                resale, or public sharing of any content is strictly prohibited.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-2">
                3. Payments
              </h2>
              <p>
                Payments are processed securely via trusted payment gateways. All prices
                are final unless explicitly stated otherwise.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-2">
                4. Limitation of Liability
              </h2>
              <p>
                GeekyFrontend is not responsible for indirect, incidental, or consequential
                damages arising from product use.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-2">
                5. Changes to Terms
              </h2>
              <p>
                We may update these Terms from time to time. Any significant changes will
                be posted on this page with the date updated above.
              </p>
            </div>

            <div>
              <p>
                For any questions or concerns, contact us at{" "}
                <a
                  href="mailto:support@geekyfrontend.com"
                  className="text-blue-600 font-semibold hover:underline"
                >
                  support@geekyfrontend.com
                </a>.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Footer note */}
        <div className="text-center text-gray-500 text-sm mt-10">
          © 2025 GeekyFrontend. All rights reserved.
        </div>
      </div>
    </section>
  );
}

export default TermsAndConditions;
