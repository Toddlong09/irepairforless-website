export default function WhyChooseUs() {
  return (
    <section className="bg-black py-24 px-6">
      <div className="max-w-6xl mx-auto">

        <h2 className="text-5xl font-bold text-center mb-4">
          Why Choose iRepairForLess?
        </h2>

        <p className="text-zinc-400 text-center mb-16">
          Trusted mobile Apple device repair throughout Central Florida.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          <div className="bg-zinc-900 rounded-2xl p-8 text-center">
            <div className="text-5xl mb-4">⭐</div>
            <h3 className="text-2xl font-bold mb-3">
              Since 2011
            </h3>
            <p className="text-zinc-400">
              Over a decade of professional Apple device repair experience.
            </p>
          </div>

          <div className="bg-zinc-900 rounded-2xl p-8 text-center">
            <div className="text-5xl mb-4">🚗</div>
            <h3 className="text-2xl font-bold mb-3">
              We Come To You
            </h3>
            <p className="text-zinc-400">
              Mobile repairs at your home, office, or another convenient location.
            </p>
          </div>

          <div className="bg-zinc-900 rounded-2xl p-8 text-center">
            <div className="text-5xl mb-4">🛡️</div>
            <h3 className="text-2xl font-bold mb-3">
              Warranty Included
            </h3>
            <p className="text-zinc-400">
              Every qualifying repair is backed by our workmanship warranty.
            </p>
          </div>

          <div className="bg-zinc-900 rounded-2xl p-8 text-center">
            <div className="text-5xl mb-4">⚡</div>
            <h3 className="text-2xl font-bold mb-3">
              Fast Repairs
            </h3>
            <p className="text-zinc-400">
              Most repairs are completed quickly so you can get back to your day.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}