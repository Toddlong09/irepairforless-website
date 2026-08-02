import { PhoneCall, Car, Wrench } from "lucide-react";

export default function RepairProcess() {
  return (
    <section className="bg-zinc-950 py-24 px-6 text-white">
      <div className="max-w-6xl mx-auto text-center">

        <h2 className="text-5xl font-bold mb-4">
          How It Works
        </h2>

        <p className="text-zinc-400 mb-16">
          Getting your Apple device repaired is simple.
        </p>

        <div className="grid md:grid-cols-3 gap-10">

          <div className="bg-zinc-900 rounded-2xl p-8 border border-zinc-800 hover:border-red-500 transition-all duration-300">
            <PhoneCall className="w-12 h-12 text-red-500 mx-auto mb-6" />
            <h3 className="text-2xl font-bold mb-4">
              Contact Us
            </h3>
            <p className="text-zinc-400">
              Call, text, or request a free quote online to tell us about your device.
            </p>
          </div>

          <div className="bg-zinc-900 rounded-2xl p-8 border border-zinc-800 hover:border-red-500 transition-all duration-300">
            <Car className="w-12 h-12 text-red-500 mx-auto mb-6" />
            <h3 className="text-2xl font-bold mb-4">
              We Come To You
            </h3>
            <p className="text-zinc-400">
              We'll meet you at your home, office, or another convenient location.
            </p>
          </div>

          <div className="bg-zinc-900 rounded-2xl p-8 border border-zinc-800 hover:border-red-500 transition-all duration-300">
            <Wrench className="w-12 h-12 text-red-500 mx-auto mb-6" />
            <h3 className="text-2xl font-bold mb-4">
              Repair Complete
            </h3>
            <p className="text-zinc-400">
              Most repairs are completed the same day so you can get back to using your device.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}