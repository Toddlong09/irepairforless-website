import { CreditCard, Mail, MapPin, MessageSquare, Phone } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="bg-black px-6 py-20 md:py-24">
      <div className="mx-auto max-w-6xl text-center">
        <h2 className="text-4xl font-bold md:text-5xl">
          Contact <span className="text-red-500">iRepairForLess</span>
        </h2>

        <p className="mt-4 text-gray-400">
          Professional mobile Apple device repairs throughout Central Florida.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-8 transition duration-300 hover:-translate-y-1 hover:border-red-500/40">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-red-500/25 bg-red-500/10 text-red-500">
              <Phone size={25} strokeWidth={1.8} aria-hidden="true" />
            </span>
            <h3 className="mt-5 text-xl font-semibold text-white">Call or Text</h3>
            <p className="mt-3 text-lg text-zinc-300">(407) 684-3730</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href="tel:+14076843730"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-red-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-700"
              >
                <Phone size={16} aria-hidden="true" />
                Call
              </a>
              <a
                href="sms:+14076843730"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-zinc-600 bg-zinc-800 px-5 py-3 text-sm font-semibold text-white transition hover:border-red-500/60 hover:bg-zinc-700"
              >
                <MessageSquare size={16} aria-hidden="true" />
                Text
              </a>
            </div>
          </div>

          <a
            href="mailto:info@irepairforless.com"
            className="group rounded-2xl border border-zinc-800 bg-zinc-900 p-8 transition duration-300 hover:-translate-y-1 hover:border-red-500/60"
          >
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-red-500/25 bg-red-500/10 text-red-500 transition group-hover:bg-red-500/15">
              <Mail size={25} strokeWidth={1.8} aria-hidden="true" />
            </span>
            <h3 className="mt-5 text-xl font-semibold text-white">Email</h3>
            <p className="mt-3 break-all text-zinc-300">info@irepairforless.com</p>
          </a>

          <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-8">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-red-500/25 bg-red-500/10 text-red-500">
              <MapPin size={25} strokeWidth={1.8} aria-hidden="true" />
            </span>
            <h3 className="mt-5 text-xl font-semibold text-white">Service Area</h3>
            <p className="mt-3 text-zinc-300">Orlando &amp; Central Florida</p>
          </div>
        </div>

        <div className="mx-auto mt-8 flex max-w-xl items-center justify-center gap-3 rounded-2xl border border-zinc-800 bg-zinc-900/70 px-5 py-4 text-zinc-300">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-red-500/25 bg-red-500/10 text-red-500">
            <CreditCard size={22} strokeWidth={1.8} aria-hidden="true" />
          </span>
          <p className="text-sm font-medium sm:text-base">
            We accept debit and credit card payments.
          </p>
        </div>
      </div>
    </section>
  );
}