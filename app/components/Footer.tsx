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
          <div className="flex flex-wrap gap-3">
            <a
              href="https://www.instagram.com/irepairforless/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="iRepairForLess on Instagram"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900 text-zinc-300 transition hover:-translate-y-1 hover:border-red-500 hover:text-red-400"
            >
              <Camera size={21} />
            </a>
            <a
              href="https://www.facebook.com/irepairforless"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="iRepairForLess on Facebook"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900 text-zinc-300 transition hover:-translate-y-1 hover:border-red-500 hover:text-red-400"
            >
              <span aria-hidden="true" className="text-2xl font-extrabold leading-none">f</span>
            </a>
            <a
              href="https://www.tiktok.com/@irepairforless"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="iRepairForLess on TikTok"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900 text-zinc-300 transition hover:-translate-y-1 hover:border-red-500 hover:text-red-400"
            >
              <Music2 size={21} />
            </a>
          </div>
          <a
            href="https://www.instagram.com/irepairforless/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-zinc-300 transition hover:text-red-400"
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
