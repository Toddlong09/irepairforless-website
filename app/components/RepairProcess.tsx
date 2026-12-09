export default function RepairProcess() {
  const steps = [
    { number: "01", title: "Diagnose", description: "We check your device and identify the issue." },
    { number: "02", title: "Explain", description: "We explain the repair options and price." },
    { number: "03", title: "Approve", description: "You approve the repair before work begins." },
    { number: "04", title: "Repair", description: "We complete the repair with care." },
    { number: "05", title: "Test & Deliver", description: "We test your device before handing it back." },
  ];

  return (
    <section id="how-it-works" className="bg-zinc-950 px-6 py-14 text-white sm:py-16">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 text-center sm:mb-10">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.22em] text-red-400">
            Simple, straightforward service
          </p>
          <h2 className="text-3xl font-bold sm:text-4xl">How It Works</h2>
          <p className="mt-3 text-sm text-zinc-400 sm:text-base">
            Five simple steps from first contact to a tested device.
          </p>
        </div>

        <ol className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-5">
          {steps.map((step, index) => (
            <li
              key={step.number}
              className={`rounded-2xl border border-zinc-800 bg-zinc-900/80 p-4 sm:p-5 ${index === 4 ? "col-span-2 md:col-span-1" : ""}`}
            >
              <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-full bg-red-600 text-sm font-bold text-white">
                {step.number}
              </div>
              <h3 className="text-base font-semibold sm:text-lg">{step.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
