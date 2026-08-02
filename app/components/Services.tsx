import {
  Smartphone,
  BatteryCharging,
  MonitorSmartphone,
  Wrench,
} from "lucide-react";

export default function Services() {
  return (
    <section className="bg-zinc-950 py-24 px-6">
      <div className="max-w-6xl mx-auto">

        <h2 className="text-5xl font-bold text-center mb-4">
          Our Services
        </h2>

        <p className="text-zinc-400 text-center mb-16">
          Professional mobile Apple device repairs at your location.
        </p>

        <div className="grid md:grid-cols-2 gap-8">

          {/* Screen & Glass Replacement */}
          <div className="bg-zinc-900 rounded-2xl p-8 border border-zinc-800 hover:border-red-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-red-500/20 transition-all duration-300">

            <div className="w-14 h-14 rounded-xl bg-red-600 flex items-center justify-center mb-6">
              <Smartphone className="w-7 h-7 text-white" />
            </div>

            <h3 className="text-2xl font-bold mb-4">
              Screen & Glass Replacement
            </h3>

            <p className="text-zinc-400">
              Cracked or damaged screen? We provide professional screen and
              glass replacements to get your device looking and working
              properly again.
            </p>

          </div>

          {/* Battery Replacement */}
          <div className="bg-zinc-900 rounded-2xl p-8 border border-zinc-800 hover:border-red-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-red-500/20 transition-all duration-300">

            <div className="w-14 h-14 rounded-xl bg-red-600 flex items-center justify-center mb-6">
              <BatteryCharging className="w-7 h-7 text-white" />
            </div>

            <h3 className="text-2xl font-bold mb-4">
              Battery Replacement
            </h3>

            <p className="text-zinc-400">
              Restore dependable battery life with a professional replacement
              for devices with weak, aging, or failing batteries.
            </p>

          </div>

          {/* LCD Replacement */}
          <div className="bg-zinc-900 rounded-2xl p-8 border border-zinc-800 hover:border-red-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-red-500/20 transition-all duration-300">

            <div className="w-14 h-14 rounded-xl bg-red-600 flex items-center justify-center mb-6">
              <MonitorSmartphone className="w-7 h-7 text-white" />
            </div>

            <h3 className="text-2xl font-bold mb-4">
              LCD Replacement
            </h3>

            <p className="text-zinc-400">
              Fix black screens, display lines, discoloration, flickering,
              and other LCD-related display problems.
            </p>

          </div>

          {/* Other Repair Issues */}
          <div className="bg-zinc-900 rounded-2xl p-8 border border-zinc-800 hover:border-red-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-red-500/20 transition-all duration-300">

            <div className="w-14 h-14 rounded-xl bg-red-600 flex items-center justify-center mb-6">
              <Wrench className="w-7 h-7 text-white" />
            </div>

            <h3 className="text-2xl font-bold mb-4">
              Other Repair Issues
            </h3>

            <p className="text-zinc-400">
              Experiencing another issue with your device? Contact us and
              we'll help diagnose the problem and determine the repair options
              available.
            </p>

          </div>

        </div>

      </div>
    </section>
  );
}