import { CarFront, ShieldCheck, MessageCircle, Wrench } from "lucide-react";

const benefits = [
  {
    icon: CarFront,
    title: "Convenient Mobile Service",
    description: "Choose a service location that works for your schedule.",
  },
  {
    icon: ShieldCheck,
    title: "Workmanship You Can Trust",
    description: "We stand behind our qualifying repairs with a workmanship warranty.",
  },
  {
    icon: MessageCircle,
    title: "Direct Communication",
    description: "Speak directly with us about your device, repair options, and quote.",
  },
  {
    icon: Wrench,
    title: "Focused Repair Experience",
    description: "Apple-device repair experience built through years of hands-on work.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-black px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-4 text-center text-4xl font-bold md:text-5xl">
          Why Choose iRepairForLess?
        </h2>
        <p className="mb-14 text-center text-zinc-400">
          A straightforward, convenient repair experience from first contact to pickup.
        </p>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {benefits.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="rounded-2xl border border-zinc-800 bg-zinc-900 p-7 text-center transition duration-300 hover:-translate-y-1 hover:border-red-500/40"
            >
              <span className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-red-500/25 bg-red-500/10 text-red-500">
                <Icon size={26} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <h3 className="mb-3 text-xl font-bold">{title}</h3>
              <p className="text-sm leading-6 text-zinc-400">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
