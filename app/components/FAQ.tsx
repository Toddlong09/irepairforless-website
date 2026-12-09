export default function FAQ() {
  const faqs = [
    {
      question: "How long does a repair take?",
      answer:
        "Many common repairs can be completed the same day. Timing depends on the device, repair, and parts availability. We'll confirm an estimate before starting.",
    },
    {
      question: "Do you come to me?",
      answer:
        "Yes. iRepairForLess provides mobile service at your home, office, or another agreed-upon convenient location throughout our Central Florida service area.",
    },
    {
      question: "Do I need an appointment?",
      answer:
        "Appointments are recommended so we can confirm your device, repair needs, parts availability, and service location before traveling.",
    },
    {
      question: "How do I get a repair quote?",
      answer:
        "Call or text (407) 684-3730, email info@irepairforless.com, or submit the quote request form. Please include your device model and a description of the issue.",
    },
    {
      question: "Do you repair MacBooks?",
      answer:
        "Yes. Contact us with your MacBook model and the issue you're experiencing so we can discuss available repair options and pricing.",
    },
    {
      question: "What payment methods do you accept?",
      answer:
        "We accept debit and credit card payments. Ask us about other available payment options when arranging your repair.",
    },
    {
      question: "Do repairs include a warranty?",
      answer:
        "Warranty coverage depends on the repair and parts used. We'll explain the applicable coverage, duration, and exclusions before the repair is approved.",
    },
    {
      question: "Can I meet you at a public location?",
      answer:
        "A public meet-up may be arranged by appointment. The location and availability must be agreed upon and confirmed before the repair.",
    },
  ];

  return (
    <section id="faq" className="bg-black py-24 px-6 text-white">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          Frequently Asked Questions
        </h2>

        <p className="text-zinc-400 text-center mb-16">
          Helpful details before scheduling your repair.
        </p>

        <div className="space-y-4">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group bg-zinc-900 border border-zinc-800 rounded-2xl p-6 open:border-red-500/40"
            >
              <summary className="cursor-pointer list-none pr-8 text-lg font-bold marker:hidden">
                {faq.question}
                <span className="float-right text-red-500 transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-4 leading-7 text-zinc-400">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
