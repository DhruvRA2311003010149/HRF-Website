import React from "react";

export default function FAQPage() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-6 pt-24">
      <div className="backdrop-blur-md bg-white/80 border border-gray-200 shadow-xl rounded-2xl p-8 max-w-3xl w-full">
        <h1 className="text-3xl font-bold text-gray-800 mb-6 font-[Quicksand] text-center">
          Frequently Asked Questions
        </h1>

        {/* FAQ 1 */}
        <div className="mb-6 bg-gray-100 p-4 rounded-xl shadow-sm">
          <h3 className="text-xl font-semibold text-gray-700 font-[Quicksand] mb-2">
            What is your return policy?
          </h3>
          <p className="text-gray-600 font-[Quicksand]">
            We offer a 30-day return policy for unused items in original packaging.
          </p>
        </div>

        {/* FAQ 2 */}
        <div className="mb-6 bg-gray-100 p-4 rounded-xl shadow-sm">
          <h3 className="text-xl font-semibold text-gray-700 font-[Quicksand] mb-2">
            How can I contact support?
          </h3>
          <p className="text-gray-600 font-[Quicksand]">
            Reach us via the contact form or email us at support@example.com.
          </p>
        </div>

        {/* FAQ 3 */}
        <div className="mb-6 bg-gray-100 p-4 rounded-xl shadow-sm">
          <h3 className="text-xl font-semibold text-gray-700 font-[Quicksand] mb-2">
            Do you offer international shipping?
          </h3>
          <p className="text-gray-600 font-[Quicksand]">
            Yes, we ship worldwide with applicable shipping charges.
          </p>
        </div>
      </div>
    </div>
  );
}
