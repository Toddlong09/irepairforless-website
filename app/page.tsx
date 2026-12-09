import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import WhyChooseUs from "./components/WhyChooseUs";
import Pricing from "./components/Pricing";
import QuoteForm from "./components/QuoteForm";
import Reviews from "./components/Reviews";
import Footer from "./components/Footer";
import FloatingButtons from "./components/FloatingButtons";
import Contact from "./components/Contact";
import About from "./components/About";
import RepairProcess from "./components/RepairProcess";
import FAQ from "./components/FAQ";
import ServiceAreaWarranty from "./components/ServiceAreaWarranty";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />
      <Hero />
      <WhyChooseUs />
      <Pricing />
      <QuoteForm />
      <RepairProcess />
      <ServiceAreaWarranty />
      <Reviews />
      <About />
      <FAQ />
      <Contact />
      <FloatingButtons />
      <Footer />
    </main>
  );
}
