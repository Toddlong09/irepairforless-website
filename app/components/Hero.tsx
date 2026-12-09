import { Truck } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-black text-white">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-32 top-24 h-96 w-96 rounded-full bg-red-600/10 blur-3xl" />
        <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-red-900/10 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-5 pb-20 pt-40 sm:px-8 sm:pb-24 sm:pt-36">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="min-w-0">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-red-300 sm:text-sm">
              <span className="h-2 w-2 rounded-full bg-red-500" />
              Serving Central Florida Since 2011
            </span>

            <div className="mb-6 inline-flex max-w-full items-center gap-3 rounded-full border border-red-500/30 bg-red-950/40 px-4 py-2.5 text-sm font-medium text-red-300 sm:px-5 sm:text-base">
              <Truck size={23} strokeWidth={1.9} className="shrink-0" aria-hidden="true" />
              <span>Fully mobile — we come to you throughout Central Florida</span>
            </div>

            <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl md:text-6xl xl:text-7xl">
              Professional Mobile
              <span className="block text-red-500">Apple Device Repair</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-7 text-zinc-300 sm:text-lg sm:leading-8">
              Fast, reliable device repairs throughout Central Florida. We come
              to your home, office, or another convenient location—making it
              easier to get your device back in working order.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
              <a
                href="tel:+14076843730"
                className="inline-flex min-h-14 items-center justify-center rounded-full bg-red-600 px-8 py-4 font-bold text-white shadow-lg shadow-red-950/40 transition hover:-translate-y-0.5 hover:bg-red-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-500"
              >
                Call Now
              </a>
              <a
                href="#contact"
                className="inline-flex min-h-14 items-center justify-center rounded-full border border-zinc-600 bg-white/5 px-8 py-4 font-bold text-white transition hover:-translate-y-0.5 hover:border-red-500 hover:bg-red-500/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-500"
              >
                Get a Free Quote
              </a>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-2 border-t border-zinc-800 pt-7 sm:mt-14 sm:gap-4 sm:pt-8">
              <div className="min-w-0">
                <p className="text-xl font-extrabold tracking-tight text-red-500 sm:text-2xl md:text-3xl">
                  Local
                </p>
                <p className="mt-1 text-xs leading-5 text-zinc-400 sm:text-sm">
                  Central Florida service
                </p>
              </div>
              <div className="min-w-0 border-x border-zinc-800 px-2 sm:px-4">
                <p className="text-xl font-extrabold tracking-tight text-red-500 sm:text-2xl md:text-3xl">
                  Mobile
                </p>
                <p className="mt-1 text-xs leading-5 text-zinc-400 sm:text-sm">
                  Service at your location
                </p>
              </div>
              <div className="min-w-0 pl-1 sm:pl-2">
                <p className="text-xl font-extrabold tracking-tight text-red-500 sm:text-2xl md:text-3xl">
                  Direct
                </p>
                <p className="mt-1 text-xs leading-5 text-zinc-400 sm:text-sm">
                  Personal customer service
                </p>
              </div>
            </div>
          </div>

          <div className="relative hidden items-center justify-center lg:flex">
            <div className="absolute h-80 w-80 rounded-full bg-red-600/15 blur-3xl xl:h-96 xl:w-96" />
            <img
              src="/images/hero/hero-phone.png"
              alt="iPhone repair service"
              className="relative w-full max-w-lg object-contain drop-shadow-2xl transition duration-500 hover:scale-[1.02]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
