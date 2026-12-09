export default function AppleDevices() {
  const devices = [
    {
      title: "iPhone",
      services: [
        "Screen Repair",
        "Battery Replacement",
        "Back Glass Repair",
        "Camera Repair",
        "Charging Port Assessment",
        "Other iPhone Issues",
      ],
    },
    {
      title: "iPad",
      services: [
        "Screen & Glass Replacement",
        "LCD Replacement",
        "Battery Replacement",
        "Diagnostic Service",
        "Other iPad Issues",
      ],
    },
    {
      title: "MacBook",
      services: [
        "Screen Replacement",
        "Battery Service",
        "Other Common MacBook Repairs",
        "Repair Options by Model",
      ],
    },
  ];

  return (
    <section id="devices" className="bg-black py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          Apple Devices We Service
        </h2>
        <p className="text-zinc-400 text-center mb-16">
          Mobile repair options for iPhone, iPad, and MacBook throughout Central Florida.
        </p>

        <div className="grid gap-8 md:grid-cols-3">
          {devices.map((device) => (
            <article
              key={device.title}
              className="rounded-3xl border border-zinc-800 bg-zinc-900 p-8 transition hover:border-red-500/60"
            >
              <h3 className="mb-6 text-3xl font-bold text-red-500">
                {device.title}
              </h3>
              <ul className="space-y-3 text-zinc-300">
                {device.services.map((service) => (
                  <li key={service} className="flex gap-3">
                    <span className="text-red-500" aria-hidden="true">✓</span>
                    <span>{service}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
