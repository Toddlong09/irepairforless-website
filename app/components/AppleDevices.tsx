export default function AppleDevices() {
  const devices = [
    {
      title: "iPhone",
      services: [
        "Screen Repair",
        "Battery Replacement",
        "Back Glass Repair",
        "Camera Repair",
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
      title: "More Apple Devices",
      services: [
        "Additional Apple repairs coming soon.",
      ],
    },
  ];

  return (
    <section id="services" className="bg-black py-24 px-6">
      <div className="max-w-7xl mx-auto">

        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          Apple Devices We Service
        </h2>

        <p className="text-zinc-400 text-center mb-16">
          Professional mobile Apple device repairs throughout Central Florida.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {devices.map((device) => (
            <div
              key={device.title}
              className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 hover:border-red-500 transition"
            >
              <h3 className="text-3xl font-bold mb-6 text-red-500">
                {device.title}
              </h3>

              <ul className="space-y-3 text-zinc-300">
                {device.services.map((service) => (
                  <li key={service}>
                    ✓ {service}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}