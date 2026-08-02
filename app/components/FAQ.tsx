export default function FAQ() {
  const faqs = [
    {
      question: "How long does a repair take?",
      answer:
        "Most repairs are completed the same day, depending on the device and repair needed.",
    },
    {
      question: "Do you come to me?",
      answer:
        "Yes! We provide mobile Apple device repair throughout Central Florida at your home, office, or another convenient location.",
    },
    {
      question: "Do you use quality replacement parts?",
      answer:
        "Yes. We use dependable replacement parts and stand behind our workmanship.",
    },
    {
      question: "How do I get a quote?",
      answer:
        "Call, text, or use our contact form for a free repair quote.",
    },
  ];

  return (
    <section className="bg-black py-24 px-6 text-white">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-5xl font-bold text-center mb-4">
          Frequently Asked Questions
        </h2>

        <p className="text-zinc-400 text-center mb-16">
          Answers to some of our most common questions.
        </p>

        <div className="space-y-6">
          {faqs.map((faq) => (
            <div
              key={faq.question}
              className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6"
            >
              <h3 className="text-xl font-bold mb-3">
                {faq.question}
              </h3>

              <p className="text-zinc-400">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}