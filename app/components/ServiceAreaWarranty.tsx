import { MapPin, ShieldCheck } from "lucide-react";

const serviceAreas = [
  {
    county: "Polk County",
    cities: ["Davenport", "Haines City"],
  },
  {
    county: "Orange County",
    cities: ["Orlando", "Winter Park", "Apopka", "Ocoee", "Winter Garden", "Lake Buena Vista"],
  },
  {
    county: "Osceola County",
    cities: ["Kissimmee", "St. Cloud"],
  },
  {
    county: "Seminole County",
    cities: ["Altamonte Springs", "Sanford", "Oviedo"],
  },
  {
    county: "Lake County",
    cities: ["Clermont"],
  },
];

export default function ServiceAreaWarranty() {
  return (
    <section className="bg-zinc-950 px-6 py-20 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <span className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-red-500/25 bg-red-500/10 text-red-500">
            <MapPin size={27} strokeWidth={1.8} aria-hidden="true" />
          </span>
          <h2 className="text-4xl font-bold md:text-5xl">
            Areas We <span className="text-red-500">Serve</span>
          </h2>
          <p className="mx-auto mt-5 max-w-3xl text-base leading-7 text-zinc-400 sm:text-lg">
            iRepairForLess provides convenient mobile Apple-device repair
            throughout Polk, Orange, Osceola, Seminole, and Lake Counties. We come to your
            home, office, or another agreed-upon location.
          </p>
        </div>

        <div className="grid overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="p-7 sm:p-9">
            <h3 className="mb-7 text-2xl font-bold text-white">
              Central Florida Communities
            </h3>
            <div className="space-y-7">
              {serviceAreas.map((area) => (
                <div key={area.county}>
                  <h4 className="mb-3 text-sm font-bold uppercase tracking-[0.14em] text-red-400">
                    {area.county}
                  </h4>
                  <ul className="grid grid-cols-2 gap-x-4 gap-y-3 text-zinc-300">
                    {area.cities.map((city) => (
                      <li key={city} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-red-500" />
                        {city}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="mt-8 border-t border-zinc-800 pt-6 text-sm leading-6 text-zinc-400">
              Don’t see your city? Contact us with your ZIP code. Service
              availability and any travel fee are confirmed before booking.
            </p>
            <a
              href="#contact"
              className="mt-5 inline-flex items-center justify-center rounded-full bg-red-600 px-6 py-3 font-semibold text-white transition hover:bg-red-700"
            >
              Check Availability
            </a>
          </div>

          <div className="flex min-h-[360px] items-center justify-center border-t border-zinc-800 bg-[#111318] p-5 sm:p-8 lg:min-h-full lg:border-l lg:border-t-0">
            <div className="w-full max-w-xl">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <span className="text-sm font-semibold uppercase tracking-[0.16em] text-zinc-300">Central Florida Coverage</span>
                <span className="flex items-center gap-2 text-xs text-zinc-400">
                  <span className="h-2.5 w-2.5 rounded-sm bg-red-500" />
                  Service area
                </span>
              </div>
              <svg viewBox="0 0 620 470" role="img" aria-label="Illustrative map highlighting iRepairForLess service counties in Central Florida" className="h-auto w-full">
                <defs>
                  <pattern id="mapGrid" width="28" height="28" patternUnits="userSpaceOnUse">
                    <path d="M 28 0 L 0 0 0 28" fill="none" stroke="#30343d" strokeWidth="1" />
                  </pattern>
                  <linearGradient id="serviceFill" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#ef4444" stopOpacity=".92" />
                    <stop offset="100%" stopColor="#991b1b" stopOpacity=".78" />
                  </linearGradient>
                </defs>
                <rect x="1" y="1" width="618" height="468" rx="20" fill="#171a21" stroke="#343943" />
                <rect x="1" y="1" width="618" height="468" rx="20" fill="url(#mapGrid)" />
                <path d="M88 70 L170 42 L260 62 L320 42 L414 70 L500 58 L550 122 L530 210 L562 284 L510 390 L422 420 L334 402 L260 430 L180 392 L112 330 L72 244 L98 160 Z" fill="#252b34" stroke="#596170" strokeWidth="3" />
                <path d="M88 70 L170 42 L260 62 L270 170 L180 190 L98 160 Z" fill="url(#serviceFill)" stroke="#ff7777" strokeWidth="2" />
                <path d="M270 62 L320 42 L414 70 L405 185 L300 190 L270 170 Z" fill="url(#serviceFill)" stroke="#ff7777" strokeWidth="2" />
                <path d="M414 70 L500 58 L550 122 L530 210 L420 205 L405 185 Z" fill="url(#serviceFill)" stroke="#ff7777" strokeWidth="2" />
                <path d="M180 190 L270 170 L300 190 L290 300 L205 320 L112 330 L98 244 Z" fill="url(#serviceFill)" stroke="#ff7777" strokeWidth="2" />
                <path d="M300 190 L405 185 L420 205 L422 300 L334 330 L290 300 Z" fill="url(#serviceFill)" stroke="#ff7777" strokeWidth="2" />
                <path d="M205 320 L290 300 L334 330 L334 402 L260 430 L180 392 L112 330 Z" fill="#303640" stroke="#596170" strokeWidth="2" />
                <path d="M420 205 L530 210 L562 284 L510 390 L422 420 L422 300 Z" fill="#303640" stroke="#596170" strokeWidth="2" />
                <g fill="#fff" fontSize="17" fontWeight="700" textAnchor="middle">
                  <text x="178" y="112">Lake</text>
                  <text x="178" y="133">County</text>
                  <text x="345" y="112">Seminole</text>
                  <text x="345" y="133">County</text>
                  <text x="475" y="145">Orange</text>
                  <text x="475" y="166">County</text>
                  <text x="192" y="245">Polk</text>
                  <text x="192" y="266">County</text>
                  <text x="355" y="248">Osceola</text>
                  <text x="355" y="269">County</text>
                </g>
                <g fill="#fca5a5" fontSize="12" fontWeight="600">
                  <text x="40" y="450">Illustrative service-area graphic — not exact county boundaries</text>
                </g>
              </svg>
              <p className="mt-3 text-center text-xs leading-5 text-zinc-500">
                Highlighted counties indicate our general service region. Contact us to confirm your ZIP code and travel availability.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-zinc-800 bg-black p-7 sm:p-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-red-500/25 bg-red-500/10 text-red-500">
              <ShieldCheck size={26} strokeWidth={1.8} aria-hidden="true" />
            </span>
            <div>
              <h3 className="mb-2 text-xl font-bold text-white">
                Repair Warranty Information
              </h3>
              <p className="leading-7 text-zinc-400">
                Warranty coverage varies by repair and replacement part. Before
                approving service, ask us to confirm the applicable warranty
                duration, what it covers, and any exclusions for your specific repair.
              </p>
              <a
                href="tel:+14076843730"
                className="mt-4 inline-flex font-semibold text-red-400 hover:text-red-300"
              >
                Ask about warranty coverage →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
