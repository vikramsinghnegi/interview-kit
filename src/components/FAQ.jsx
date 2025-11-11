function FAQ() {
  return (
    <section id="faq" className="bg-gray-50 py-20">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-12">
          Frequently Asked <span className="text-blue-600">Questions</span>
        </h2>

        <div className="space-y-6">

          {/* Access after payment */}
          <details className="bg-white p-6 rounded-xl shadow hover:shadow-md transition">
            <summary className="font-semibold text-lg cursor-pointer">
              📥 How do I access the content?
            </summary>
            <p className="mt-2 text-gray-600">
              You’ll instantly receive an email with your access link right after payment.
              You can log in anytime from any device.
            </p>
          </details>

          {/* Future updates */}
          <details className="bg-white p-6 rounded-xl shadow hover:shadow-md transition">
            <summary className="font-semibold text-lg cursor-pointer">
              🔄 Do I get future updates?
            </summary>
            <p className="mt-2 text-gray-600">
              Yes! You’ll receive lifetime access to all future updates and new questions at no extra cost.
            </p>
          </details>

          {/* Beginner friendly */}
          <details className="bg-white p-6 rounded-xl shadow hover:shadow-md transition">
            <summary className="font-semibold text-lg cursor-pointer">
              👶 Is this beginner friendly?
            </summary>
            <p className="mt-2 text-gray-600">
              Absolutely. Each kit starts from the basics and gradually moves to advanced interview-level concepts.
            </p>
          </details>

          {/* JS kit included */}
          <details className="bg-white p-6 rounded-xl shadow hover:shadow-md transition">
            <summary className="font-semibold text-lg cursor-pointer">
              📦 Is JS Kit included in Complete Kit?
            </summary>
            <p className="mt-2 text-gray-600">
              Yes! The Frontend Complete Kit includes the full JavaScript and React interview kits — all in one pack.
            </p>
          </details>

          {/* Duration */}
          <details className="bg-white p-6 rounded-xl shadow hover:shadow-md transition">
            <summary className="font-semibold text-lg cursor-pointer">
              ⏰ How long does it take to complete?
            </summary>
            <p className="mt-2 text-gray-600">
              Most learners finish the kit within 2–4 weeks depending on their daily study schedule.
              You can revisit anytime since access is lifetime.
            </p>
          </details>

          {/* Content authenticity */}
          <details className="bg-white p-6 rounded-xl shadow hover:shadow-md transition">
            <summary className="font-semibold text-lg cursor-pointer">
              ✅ Is the content genuine?
            </summary>
            <p className="mt-2 text-gray-600">
              100% genuine — curated from real interviews and crafted by engineers who’ve cracked them successfully.
            </p>
          </details>

          {/* Refund policy */}
          <details className="bg-white p-6 rounded-xl shadow hover:shadow-md transition">
            <summary className="font-semibold text-lg cursor-pointer">
              💸 Is there a refund policy?
            </summary>
            <p className="mt-2 text-gray-600">
              Since the kits provide instant access to digital content, refunds are not available.  
              However, we ensure top-quality and regularly updated material to give you full value for your purchase.
            </p>
          </details>

        </div>
      </div>
    </section>
  );
}


export default FAQ;

