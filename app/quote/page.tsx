import Navbar from "../components/Navbar";
import QuoteForm from "../components/QuoteForm";
import Footer from "../components/Footer";
import FloatingButtons from "../components/FloatingButtons";

export default function QuotePage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />
      <div className="pt-24">
        <QuoteForm />
      </div>
      <Footer />
      <FloatingButtons />
    </main>
  );
}
