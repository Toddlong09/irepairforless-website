import { MapPin, ShieldCheck } from "lucide-react";

export default function ServiceAreaWarranty() {
  return (
    <section className="bg-black px-6 py-20">
      <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
        <article className="rounded-2xl border border-zinc-800 bg-zinc-900 p-8">
          <span className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-red-500/25 bg-red-500/10 text-red-500">
            <MapPin size={26} strokeWidth={1.8} aria-hidden="true" />
          </span>
          <h2 className="mb-3 text-2xl font-bold">Central Florida Service Area</h2>
          <p className="leading-7 text-zinc-400">
            Mobile repair service throughout Polk, Orange, and Osceola Counties.
            Contact us with your ZIP code to confirm availability and travel details.
          </p>
          <a href="#contact" className="mt-5 inline-flex font-semibold text-red-400 hover:text-red-300">
            Check service availability →
          </a>
        </article>

        <article className="rounded-2xl border border-zinc-800 bg-zinc-900 p-8">
          <span className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-red-500/25 bg-red-500/10 text-red-500">
            <ShieldCheck size={26} strokeWidth={1.8} aria-hidden="true" />
          </span>
          <h2 className="mb-3 text-2xl font-bold">Repair Warranty Information</h2>
          <p className="leading-7 text-zinc-400">
            Warranty coverage varies by repair and replacement part. Before approving
            service, ask us to confirm the applicable warranty duration, what it covers,
            and any exclusions for your specific repair.
          </p>
          <a href="tel:+14076843730" className="mt-5 inline-flex font-semibold text-red-400 hover:text-red-300">
            Ask about warranty coverage →
          </a>
        </article>
      </div>
    </section>
  );
}
