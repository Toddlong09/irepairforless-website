export default function Pricing() {
  return (
    <section className="bg-zinc-950 py-24 px-6">
      <div className="max-w-6xl mx-auto">

        <h2 className="text-5xl font-bold text-center mb-4">
          Starting Prices
        </h2>

        <p className="text-zinc-400 text-center mb-16">
          Quality parts, professional installation, and mobile service throughout Central Florida.
        </p>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-zinc-900 rounded-2xl p-8 border border-zinc-800">
            <h3 className="text-2xl font-bold mb-3">
              📱 Screen Repair
            </h3>

            <p className="text-4xl font-bold text-red-500 mb-4">
              From $40
            </p>

            <ul className="space-y-2 text-zinc-400 mb-8">
              <li>✓ High-quality replacement parts</li>
              <li>✓ Fast mobile service</li>
              <li>✓ Warranty included</li>
            </ul>

            <button className="w-full bg-red-600 hover:bg-red-700 transition rounded-xl py-3 font-semibold">
              Request Quote
            </button>
          </div>

          <div className="bg-zinc-900 rounded-2xl p-8 border-2 border-red-600">
            <div className="text-center text-red-500 font-bold mb-3">
              MOST POPULAR
            </div>

            <h3 className="text-2xl font-bold mb-3">
              🔋 Battery Replacement
            </h3>

            <p className="text-4xl font-bold text-red-500 mb-4">
              From $50
            </p>

            <ul className="space-y-2 text-zinc-400 mb-8">
              <li>✓ Premium battery</li>
              <li>✓ Same-day service available</li>
              <li>✓ Warranty included</li>
            </ul>

            <button className="w-full bg-red-600 hover:bg-red-700 transition rounded-xl py-3 font-semibold">
              Request Quote
            </button>
          </div>

          <div className="bg-zinc-900 rounded-2xl p-8 border border-zinc-800">
            <h3 className="text-2xl font-bold mb-3">
              ⚡ Charging Port Repair
            </h3>

            <p className="text-4xl font-bold text-red-500 mb-4">
              Call
            </p>

            <ul className="space-y-2 text-zinc-400 mb-8">
              <li>✓ Free diagnosis</li>
              <li>✓ Professional repair</li>
              <li>✓ Mobile service available</li>
            </ul>

            <button className="w-full bg-red-600 hover:bg-red-700 transition rounded-xl py-3 font-semibold">
              Get Estimate
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}