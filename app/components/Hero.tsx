export default function Hero() {

  return (

    <section className="bg-black text-white">

      <div className="max-w-7xl mx-auto px-6 pt-36 pb-24">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT SIDE */}

          <div>

            <span className="inline-block bg-red-600 px-4 py-2 rounded-full text-sm font-semibold mb-6">

              Serving Central Florida Since 2011

            </span>

            <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">

              Professional

              <br />

              Mobile

              <span className="text-red-500"> Apple Device </span>

              Repair

            </h1>

            <p className="mt-6 text-xl text-gray-300 max-w-xl">

              Fast, reliable Apple device repairs throughout Central Florida.

              We come directly to your home, office, or another convenient

              location—saving you time while delivering repairs you can trust.

            </p>

            <div className="flex flex-wrap gap-4 mt-10">

              <a

                href="tel:4076843730"

                className="bg-red-600 hover:bg-red-700 px-8 py-4 rounded-full font-bold transition"

              >

                Call Now

              </a>

              <a

                href="#contact"

                className="border-2 border-white hover:border-red-500 hover:text-red-500 px-8 py-4 rounded-full font-bold transition"

              >

                Get a Free Quote

              </a>

            </div>

            <div className="flex gap-16 mt-14">

              <div>

                <h3 className="text-3xl font-bold text-red-500">15+</h3>

                <p className="text-gray-400">Years Experience</p>

              </div>

              <div>

                <h3 className="text-3xl font-bold text-red-500">

                  Same Day

                </h3>

                <p className="text-gray-400">Repairs</p>

              </div>

              <div>

                <h3 className="text-3xl font-bold text-red-500">5★</h3>

                <p className="text-gray-400">Service</p>

              </div>

            </div>

          </div>

          {/* RIGHT SIDE */}

          <div className="hidden lg:flex justify-center relative">

            <div className="absolute w-96 h-96 bg-red-600/20 blur-3xl rounded-full"></div>

            <img

              src="/images/hero/hero-phone.png"

              alt="iPhone Repair"

              className="w-full max-w-lg drop-shadow-2xl hover:scale-105 transition duration-500"

            />

          </div>

        </div>

      </div>

    </section>

  );

}
