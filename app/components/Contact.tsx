export default function Contact() {
  return (
    <section id="contact" className="bg-black py-24 px-6">
    
      <div className="max-w-6xl mx-auto px-6 text-center">

        <h2 className="text-5xl font-bold">
          Contact <span className="text-red-500">iRepairForLess</span>
        </h2>

        <p className="text-gray-400 mt-4">
          Professional mobile Apple device repairs throughout Central Florida.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mt-14">

          <div className="bg-zinc-900 rounded-2xl p-8 border border-zinc-800">
            <h3 className="text-red-500 text-xl font-bold">
              📞 Call
            </h3>

            <p className="mt-4 text-lg">
              (407) 684-3730
            </p>
          </div>

          <div className="bg-zinc-900 rounded-2xl p-8 border border-zinc-800">
            <h3 className="text-red-500 text-xl font-bold">
              ✉ Email
            </h3>

            <p className="mt-4 break-all">
              iRepairForLess@gmail.com
            </p>
          </div>

          <div className="bg-zinc-900 rounded-2xl p-8 border border-zinc-800">
            <h3 className="text-red-500 text-xl font-bold">
              📍 Service Area
            </h3>

            <p className="mt-4">
              Orlando & Central Florida
            </p>
          </div>

        </div>

        <a
          href="tel:4076843730"
          className="inline-block mt-12 bg-red-600 hover:bg-red-700 px-10 py-4 rounded-full font-bold transition"
        >
          Call Now
        </a>

      </div>
    </section>
  );
}