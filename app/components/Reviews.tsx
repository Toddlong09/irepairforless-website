import { Star } from "lucide-react";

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
    <section id="reviews" className="bg-black py-20 sm:py-24 px-6">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl sm:text-5xl font-bold mb-4 tracking-tight">
          Customer Reviews
        </h2>

        <p className="text-gray-400 mb-12 sm:mb-14">
          Trusted by customers throughout Central Florida.
        </p>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {reviews.map((review, index) => (
            <article
              key={index}
              className="group flex flex-col items-start text-left bg-gradient-to-b from-zinc-900 to-zinc-950 rounded-2xl p-7 sm:p-8 border border-white/10 hover:border-red-500/40 hover:-translate-y-1 transition-all duration-300"
            >
              <div
                className="flex items-center gap-1 mb-6 text-[#C7A56B]"
                aria-label="5 out of 5 stars"
              >
                {Array.from({ length: 5 }).map((_, starIndex) => (
                  <Star
                    key={starIndex}
                    size={17}
                    strokeWidth={1.7}
                    fill="currentColor"
                    aria-hidden="true"
                  />
                ))}
              </div>

              <p className="text-gray-300 leading-relaxed mb-8 flex-1">
                “{review.review}”
              </p>

              <div className="w-full pt-5 border-t border-white/10">
                <h3 className="font-semibold text-white tracking-wide">
                  {review.name}
                </h3>
                <p className="text-xs text-gray-500 mt-1">Customer</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}