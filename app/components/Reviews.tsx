export default function Reviews() {
  const reviews = [
    {
      name: "Michael R.",
      review:
        "Todd repaired my iPhone screen in less than 30 minutes. Professional, affordable, and came directly to my house!",
    },
    {
      name: "Ashley T.",
      review:
        "Excellent communication and quality work. My phone looks brand new. Highly recommend iRepairForLess.",
    },
    {
      name: "James W.",
      review:
        "Fast service, fair pricing, and very knowledgeable. I'll definitely use them again.",
    },
  ];

  return (
   <section id="reviews" className="bg-black py-24 px-6">
    
      <div className="max-w-6xl mx-auto text-center">

        <h2 className="text-5xl font-bold mb-4">
          Customer Reviews
        </h2>

        <p className="text-gray-400 mb-16">
          Trusted by customers throughout Central Florida.
        </p>

        <div className="grid md:grid-cols-3 gap-8">

          {reviews.map((review, index) => (
            <div
              key={index}
              className="bg-zinc-900 rounded-3xl p-8 border border-zinc-800 hover:border-red-500 transition"
            >
              <div className="text-yellow-400 text-2xl mb-4">
                ★★★★★
              </div>

              <p className="text-gray-300 mb-6 italic">
                "{review.review}"
              </p>

              <h3 className="font-bold text-red-500">
                {review.name}
              </h3>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}