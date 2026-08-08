import Navbar from "../components/Navbar";

import Services from "../components/Services";

import AppleDevices from "../components/AppleDevices";

import Pricing from "../components/Pricing";

import Footer from "../components/Footer";

import FloatingButtons from "../components/FloatingButtons";

export default function ServicesPage() {

  return (

    <main className="min-h-screen bg-black text-white">

      <Navbar />

      <section className="px-6 py-20 text-center">

        <h1 className="text-4xl font-bold md:text-6xl">

          Phone & Device Repair Services

        </h1>

        <p className="mx-auto mt-6 max-w-3xl text-lg text-gray-300">

          Professional mobile device repair throughout Central Florida.

          iRepairForLess provides convenient on-site repair services for

          iPhones, iPads, and other Apple devices.

        </p>

      </section>

      <Services />

      <AppleDevices />

      <Pricing />

      <section className="px-6 py-20 text-center">

        <h2 className="text-3xl font-bold md:text-4xl">

          Need a Repair?

        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-gray-300">

          Get your device repaired without the hassle of visiting a repair

          shop. Contact iRepairForLess today to schedule your repair.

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
