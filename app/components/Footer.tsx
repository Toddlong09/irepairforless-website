import {
  Phone,
  Mail,
  Clock,
  MapPin,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-800 py-16 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-12">

        {/* Business Info */}
        <div>
          <h2 className="text-3xl font-bold text-white mb-4">
            <span className="text-red-500">iRepair</span>ForLess
          </h2>

          <p className="text-zinc-400 leading-7">
            Professional Apple device repairs throughout Central Florida.
            Choose convenient mobile service at your location or an
            appointment at an agreed-upon public meet-up location.
          </p>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-6">
            Contact
          </h3>

          <div className="space-y-4 text-zinc-400">

            <a
              href="tel:+14076843730"
              className="flex items-center gap-3 hover:text-white transition"
            >
              <Phone size={18} className="text-red-500 shrink-0" />
              <span>407-684-3730</span>
            </a>

            <a
              href="mailto:iRepairForLess@gmail.com"
              className="flex items-center gap-3 hover:text-white transition"
            >
              <Mail size={18} className="text-red-500 shrink-0" />
              <span>iRepairForLess@gmail.com</span>
            </a>

            <div className="flex items-center gap-3">
              <Clock size={18} className="text-red-500 shrink-0" />
              <span>Mon–Sat: 8 AM – 8 PM</span>
            </div>

            <div className="flex items-center gap-3">
              <MapPin size={18} className="text-red-500 shrink-0" />
              <span>Serving Central Florida</span>
            </div>

          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-6">
            Quick Links
          </h3>

          <div className="flex flex-col space-y-3 text-zinc-400">

            <a
              href="/"
              className="hover:text-red-500 transition"
            >
              Home
            </a>

            <a
              href="/services"
              className="hover:text-red-500 transition"
            >
              Services
            </a>

            <a
              href="/#gallery"
              className="hover:text-red-500 transition"
            >
              Gallery
            </a>

            <a
              href="/#about"
              className="hover:text-red-500 transition"
            >
              About
            </a>

            <a
              href="/#quote"
              className="hover:text-red-500 transition"
            >
              Get a Quote
            </a>

          </div>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-6">
            Follow Us
          </h3>

          <p className="text-zinc-400 mb-5">
            Follow iRepairForLess for repair photos, updates, and more.
          </p>

          <div className="flex gap-4">

            {/* Instagram */}
            <a
              href="https://www.instagram.com/irepairforless/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="iRepairForLess on Instagram"
              className="w-12 h-12 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center hover:border-red-500 hover:-translate-y-1 transition-all duration-300"
            >
              <img
                src="/images/instagram.png"
                alt="Instagram"
                className="w-8 h-8 object-contain"
              />
            </a>

            {/* Facebook */}
            <a
              href="https://www.facebook.com/irepairforless"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="iRepairForLess on Facebook"
              className="w-12 h-12 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center hover:border-red-500 hover:-translate-y-1 transition-all duration-300"
            >
              <img
                src="/images/facebook.png"
                alt="Facebook"
                className="w-8 h-8 object-contain"
              />
            </a>

            {/* TikTok */}
            <a
              href="https://www.tiktok.com/@irepairforless"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="iRepairForLess on TikTok"
              className="w-12 h-12 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center hover:border-red-500 hover:-translate-y-1 transition-all duration-300"
            >
              <img
                src="/images/tiktok.png"
                alt="TikTok"
                className="w-8 h-8 object-contain"
              />
            </a>

          </div>

          <p className="text-zinc-500 text-sm mt-4">
            @iRepairForLess
          </p>
        </div>

      </div>

      {/* Bottom */}
      <div className="border-t border-zinc-800 mt-12 pt-8 text-center text-zinc-500">
        © {new Date().getFullYear()} iRepairForLess • Professional Apple Device
        Repair Since 2011
      </div>
    </footer>
  );
}
