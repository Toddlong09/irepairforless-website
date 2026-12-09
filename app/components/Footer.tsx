import {
  Phone,
  Mail,
  Clock,
  MapPin,
  Camera,
  Music2,
  ArrowUpRight,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-800 bg-zinc-950 px-6 py-14 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-12">
        <div>
          <h2 className="mb-4 text-2xl font-bold">
            <span className="text-red-500">iRepair</span>ForLess
          </h2>
          <p className="max-w-sm text-sm leading-6 text-zinc-400">
            Professional Apple device repairs throughout Central Florida.
            Convenient mobile service at your location or an appointment at an
            agreed-upon public meet-up location.
          </p>
        </div>

        <div>
          <h3 className="mb-5 text-lg font-semibold">Contact</h3>
          <div className="space-y-3 text-sm text-zinc-400">
            <a href="tel:+14076843730" className="flex items-center gap-3 transition hover:text-white">
              <Phone size={17} className="shrink-0 text-red-500" />
              <span>407-684-3730</span>
            </a>
            <a href="mailto:info@irepairforless.com" className="flex items-center gap-3 transition hover:text-white">
              <Mail size={17} className="shrink-0 text-red-500" />
              <span>info@irepairforless.com</span>
            </a>
            <div className="flex items-center gap-3">
              <Clock size={17} className="shrink-0 text-red-500" />
              <span>Mon–Sat: 8 AM – 8 PM</span>
            </div>
            <div className="flex items-center gap-3">
              <Clock size={17} className="shrink-0 text-red-500" />
              <span>Sunday: By appointment</span>
            </div>
            <div className="flex items-start gap-3">
              <MapPin size={17} className="mt-0.5 shrink-0 text-red-500" />
              <span>Serving Polk, Orange &amp; Osceola Counties</span>
            </div>
          </div>
        </div>

        <div>
          <h3 className="mb-5 text-lg font-semibold">Quick Links</h3>
          <div className="flex flex-col gap-3 text-sm text-zinc-400">
            <a href="/" className="transition hover:text-red-500">Home</a>
            <a href="/#services" className="transition hover:text-red-500">Services</a>
            <a href="/#about" className="transition hover:text-red-500">About</a>
            <a href="/#reviews" className="transition hover:text-red-500">Reviews</a>
            <a href="/#faq" className="transition hover:text-red-500">FAQs</a>
            <a href="/#contact" className="transition hover:text-red-500">Contact</a>
          </div>
        </div>

        <div>
          <h3 className="mb-3 text-lg font-semibold">Connect With Us</h3>
          <p className="mb-5 max-w-xs text-sm leading-6 text-zinc-400">
            See recent repairs, helpful updates, and what’s happening at iRepairForLess.
          </p>
          <div className="flex flex-wrap gap-2.5">
            <a
              href="https://www.instagram.com/irepairforless/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow iRepairForLess on Instagram"
              className="group inline-flex items-center gap-2.5 rounded-full border border-zinc-700 bg-zinc-900 px-3.5 py-2.5 text-sm font-medium text-zinc-200 transition duration-200 hover:-translate-y-0.5 hover:border-red-500/70 hover:bg-red-950/40 hover:text-white"
            >
              <Camera size={18} strokeWidth={2.1} className="text-red-400 transition group-hover:text-red-300" />
              <span>Instagram</span>
              <ArrowUpRight size={14} className="text-zinc-500 group-hover:text-red-300" />
            </a>
            <a
              href="https://www.facebook.com/irepairforless"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow iRepairForLess on Facebook"
              className="group inline-flex items-center gap-2.5 rounded-full border border-zinc-700 bg-zinc-900 px-3.5 py-2.5 text-sm font-medium text-zinc-200 transition duration-200 hover:-translate-y-0.5 hover:border-red-500/70 hover:bg-red-950/40 hover:text-white"
            >
              <span aria-hidden="true" className="flex h-[18px] w-[18px] items-end justify-center rounded-sm bg-red-500/15 text-base font-bold leading-[18px] text-red-400">f</span>
              <span>Facebook</span>
              <ArrowUpRight size={14} className="text-zinc-500 group-hover:text-red-300" />
            </a>
            <a
              href="https://www.tiktok.com/@irepairforless"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow iRepairForLess on TikTok"
              className="group inline-flex items-center gap-2.5 rounded-full border border-zinc-700 bg-zinc-900 px-3.5 py-2.5 text-sm font-medium text-zinc-200 transition duration-200 hover:-translate-y-0.5 hover:border-red-500/70 hover:bg-red-950/40 hover:text-white"
            >
              <Music2 size={18} strokeWidth={2.1} className="text-red-400 transition group-hover:text-red-300" />
              <span>TikTok</span>
              <ArrowUpRight size={14} className="text-zinc-500 group-hover:text-red-300" />
            </a>
          </div>
          <a
            href="https://www.instagram.com/irepairforless/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-zinc-400 transition hover:text-red-400"
          >
            @iRepairForLess <ArrowUpRight size={15} />
          </a>
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-7xl border-t border-zinc-800 pt-7 text-center text-xs text-zinc-500">
        © {new Date().getFullYear()} iRepairForLess • Professional Apple Device Repair Since 2011
      </div>
    </footer>
  );
}
