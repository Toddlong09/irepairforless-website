export default function FloatingButtons() {
  return (
    <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-50">

      {/* Call Button */}
      <a
        href="tel:4076843730"
        className="bg-red-600 hover:bg-red-700 text-white px-5 py-3 rounded-full shadow-xl font-semibold transition duration-300 text-center"
      >
        📞 Call Now
      </a>

      {/* Text Button */}
      <a
        href="sms:4076843730"
        className="bg-white hover:bg-gray-200 text-black px-5 py-3 rounded-full shadow-xl font-semibold transition duration-300 text-center"
      >
        💬 Text Us
      </a>

    </div>
  );
}