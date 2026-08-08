import Image from "next/image";

import Link from "next/link";

export default function Navbar() {

  return (

    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-zinc-800">

      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

        <Link href="/" className="flex items-center">

          <Image

            src="/images/logo/logo.png"

            alt="iRepairForLess"

            width={340}

            height={100}

            className="h-20 w-auto"

          />

        </Link>

        <div className="hidden md:flex gap-8 text-white">

          <a

            href="#services"

            className="hover:text-red-500 transition"

          >

            Services

          </a>

          <a

            href="#about"

            className="hover:text-red-500 transition"

          >

            About

          </a>

          <a

            href="#reviews"

            className="hover:text-red-500 transition"

          >

            Reviews

          </a>

          <a

            href="#contact"

            className="hover:text-red-500 transition"

          >

            Contact

          </a>

          <a

            href="#quote"

            className="hover:text-red-500 transition"

          >

            Get a Quote

          </a>

        </div>

        <a

          href="tel:4076843730"

          className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-full transition"

        >

          Call Now

        </a>

      </div>

    </nav>

  );

}
