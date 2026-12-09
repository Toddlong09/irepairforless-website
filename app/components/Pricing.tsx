const services = [
  {
    title: "Screen Repair",
    description:
      "Cracked, damaged, or unresponsive display? Ask about professional screen replacement for your device.",
    image:
      "https://images.pexels.com/photos/31884550/pexels-photo-31884550.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Close-up photograph of a smartphone with a cracked screen resting on a blue repair mat; no people shown",
  },
  {
    title: "Battery Replacement",
    description:
      "If your battery drains quickly or no longer holds a charge, contact us to discuss replacement options.",
    image:
      "https://images.pexels.com/photos/31862950/pexels-photo-31862950.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Opened smartphone with its battery and internal components arranged on a blue repair mat with tools; no people shown",
  },
  {
    title: "Charging Port Repair",
    description:
      "Having trouble charging or connecting your device? Request an assessment for charging port issues.",
    image:
      "https://media-assets.vanityfair.it/photos/614daae2ef12e1efaa70dc4a/1%3A1/w_858%2Ch_858%2Cc_limit/iphone2.jpg",
    alt: "Close-up photograph of the bottom edge of an iPhone showing its Lightning charging port and speaker grilles",
  },
  {
    title: "MacBook Repair",
    description:
      "Need a MacBook screen replacement, battery service, or help with another issue? Contact us for repair options and a quote.",
    image:
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1200&q=85",
    alt: "Modern MacBook laptop displayed on a dark desk",
  },
];

export default function Pricing() {
  return (
    <section className="bg-zinc-950 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-4 text-center text-4xl font-bold md:text-5xl">
          Popular Repair Services
        </h2>

        <p className="mb-16 text-center text-zinc-400">
          Professional mobile device repairs at your location throughout Central Florida.
          Contact us for a quote based on your device and repair needs.
        </p>

        <div className="grid gap-8 md:grid-cols-2">
          {services.map((service) => (
            <article
              key={service.title}
              className="group overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 transition duration-300 hover:-translate-y-1 hover:border-red-500/60"
            >
              <div className="relative h-52 overflow-hidden bg-zinc-800">
                <img
                  src={service.image}
                  alt={service.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              </div>

              <div className="p-7">
                <h3 className="mb-3 text-2xl font-bold text-white">
                  {service.title}
                </h3>
                <p className="mb-7 leading-7 text-zinc-400">
                  {service.description}
                </p>
                <a
                  href="#contact"
                  className="inline-flex w-full items-center justify-center rounded-xl bg-red-600 px-5 py-3 font-semibold text-white transition hover:bg-red-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-500"
                >
                  Request a Quote
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}