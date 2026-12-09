import { Award, CarFront, ShieldCheck, Zap } from "lucide-react";

const benefits = [
  {
    icon: Award,
    title: "Since 2011",
    description: "Over a decade of professional Apple device repair experience.",
  },
  {
    icon: CarFront,
    title: "We Come To You",
    description: "Mobile repairs at your home, office, or another convenient location.",
  },
  {
    icon: ShieldCheck,
    title: "Warranty Included",
    description: "Every qualifying repair is backed by our workmanship warranty.",
  },
  {
    icon: Zap,
    title: "Fast Repairs",
    description: "Most repairs are completed quickly so you can get back to your day.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-black px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-4 text-center text-4xl font-bold md:text-5xl">
          Why Choose iRepairForLess?
        </h2>

        <p className="mb-16 text-center text-zinc-400">
          Trusted mobile Apple device repair throughout Central Florida.
        </p>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {benefits.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="rounded-2xl border border-zinc-800 bg-zinc-900 p-8 text-center transition duration-300 hover:-translate-y-1 hover:border-red-500/40"
            >
              <span className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-red-500/25 bg-red-500/10 text-red-500">
                <Icon size={27} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <h3 className="mb-3 text-2xl font-bold">{title}</h3>
              <p className="text-zinc-400">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
