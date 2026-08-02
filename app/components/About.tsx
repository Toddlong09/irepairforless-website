export default function About() {
  return (
    <section id="about" className="bg-zinc-950 py-24 px-6">
      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            About <span className="text-red-500">iRepairForLess</span>
          </h2>

          <p className="text-gray-300 text-lg leading-8 max-w-3xl mx-auto">
            Since 2011, iRepairForLess has provided professional Apple device
            repair services throughout Central Florida. We offer flexible
            repair options designed to make getting your device repaired as
            convenient as possible.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">

          {/* Experience */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 text-center">
            <p className="text-red-500 text-3xl font-bold mb-2">
              Since 2011
            </p>

            <p className="text-zinc-400">
              Over a decade of hands-on experience repairing Apple devices.
            </p>
          </div>

          {/* Flexible Service */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 text-center">
            <p className="text-red-500 text-3xl font-bold mb-2">
              Flexible Repair Options
            </p>

            <p className="text-zinc-400">
              We can come to you, or you can meet us at an agreed-upon public
              location in your area. Choose the option that works best for
              your schedule.
            </p>
          </div>

          {/* Quality */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 text-center">
            <p className="text-red-500 text-3xl font-bold mb-2">
              Quality Service
            </p>

            <p className="text-zinc-400">
              Professional repairs with attention to quality and customer
              satisfaction.
            </p>
          </div>

        </div>

        <p className="text-zinc-500 text-sm text-center mt-8 max-w-2xl mx-auto">
          Meet-up repairs are available by appointment at an agreed-upon
          public location. Location and availability are confirmed before
          your repair.
        </p>

      </div>
    </section>
  );
}