import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import WhyChooseUs from "./components/WhyChooseUs";
import Pricing from "./components/Pricing";
import Reviews from "./components/Reviews";
import AppleDevices from "./components/AppleDevices";
import Footer from "./components/Footer";
import FloatingButtons from "./components/FloatingButtons";
import Contact from "./components/Contact";
import About from "./components/About";
import RepairProcess from "./components/RepairProcess";
import FAQ from "./components/FAQ";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />
      <Hero />
      <WhyChooseUs />
      <RepairProcess />
      <Services />
      <AppleDevices />
      <Pricing />
      <Reviews />
      <About />
      <FAQ />
      <Contact />
      <FloatingButtons />
      <Footer />
    </main>
  );
}
