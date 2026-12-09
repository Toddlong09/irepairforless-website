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

          <div className="min-h-[340px] border-t border-zinc-800 bg-zinc-800 lg:min-h-full lg:border-l lg:border-t-0">
            <iframe
              title="Map of the Central Florida service area for iRepairForLess"
              src="https://www.google.com/maps?q=Polk+County,+Orange+County,+Osceola+County,+Seminole+County,+and+Lake+County,+Florida&output=embed"
              className="h-full min-h-[340px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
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
