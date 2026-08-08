import Navbar from "../components/Navbar";

import Footer from "../components/Footer";

import FloatingButtons from "../components/FloatingButtons";

export default function AboutPage() {

  return (

    <main className="min-h-screen bg-black text-white">

      <Navbar />

      <section className="px-6 py-20 text-center">

        <h1 className="text-4xl font-bold md:text-6xl">

          About iRepairForLess

        </h1>

        <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-300">

          iRepairForLess provides convenient, professional mobile device

          repair services throughout Central Florida. Our goal is simple:

          make quality device repair easier, faster, and more convenient.

        </p>

      </section>

      <section className="mx-auto max-w-5xl px-6 pb-20">

        <div className="rounded-2xl border border-gray-800 bg-gray-950 p-8 md:p-12">

          <h2 className="text-3xl font-bold">

            Convenient Repair. Professional Service.

          </h2>

          <p className="mt-6 leading-8 text-gray-300">

            Instead of spending your day waiting at a repair shop,

            iRepairForLess brings the repair service to you. We provide

            convenient repair solutions for phones, tablets, and other

            supported devices.

          </p>

          <p className="mt-6 leading-8 text-gray-300">

            From cracked screens and battery replacements to charging

            problems and other common device issues, we're focused on

            providing dependable service and getting your device back in

            your hands.

          </p>

        </div>

      </section>

      <section className="px-6 pb-20 text-center">

        <h2 className="text-3xl font-bold md:text-4xl">

          Need Device Repair?

        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-gray-300">

          Let iRepairForLess make your repair simple and convenient.

        </p>

        <a

          href="/#contact"

          className="mt-8 inline-block rounded-lg bg-red-600 px-8 py-4 font-semibold text-white transition hover:bg-red-700"

        >

          Contact Us

        </a>

      </section>

      <FloatingButtons />

      <Footer />

    </main>

  );

}
