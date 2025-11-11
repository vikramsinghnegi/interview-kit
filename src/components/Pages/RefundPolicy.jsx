import React from "react";
import { motion } from "framer-motion";

function RefundPolicy() {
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
            Refund <span className="text-blue-600">Policy</span>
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
            At <strong className="text-gray-900">GeekyFrontend</strong>, we aim to
            provide the best learning experience through our digital interview
            kits. However, since all our products are **digital**, we{" "}
            <strong className="text-red-500">do not offer refunds</strong> once
            access to the material has been provided.
          </p>

          <div className="space-y-10 text-gray-700 leading-relaxed">
            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-2">
                1. Non-Refundable Products
              </h2>
              <p>
                All purchases for downloadable or online content (such as
                interview kits, PDFs, or study guides) are final and non-refundable
                after successful payment and access delivery.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-2">
                2. Exceptional Cases
              </h2>
              <p>
                Refunds may only be approved in rare cases, such as duplicate
                payments or verified technical issues preventing access. Such
                requests must be made within <strong>48 hours</strong> of the
                transaction.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-2">
                3. Support
              </h2>
              <p>
                For any payment or access concerns, please contact our support team
                at{" "}
                <a
                  href="mailto:support@geekyfrontend.com"
                  className="text-blue-600 font-semibold hover:underline"
                >
                  support@geekyfrontend.com
                </a>
                . Our team will review and assist you promptly.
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

export default RefundPolicy;
