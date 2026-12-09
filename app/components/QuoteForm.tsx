"use client";

import { FormEvent, useState } from "react";
import { CreditCard } from "lucide-react";

const deviceModels: Record<string, string[]> = {
  iPhone: [
    "iPhone 17 Pro Max",
    "iPhone 17 Pro",
    "iPhone Air",
    "iPhone 17",
    "iPhone 16e",
    "iPhone 16 Pro Max",
    "iPhone 16 Pro",
    "iPhone 16 Plus",
    "iPhone 16",
    "iPhone 15 Pro Max",
    "iPhone 15 Pro",
    "iPhone 15 Plus",
    "iPhone 15",
    "iPhone 14 Pro Max",
    "iPhone 14 Pro",
    "iPhone 14 Plus",
    "iPhone 14",
    "iPhone SE (3rd Gen)",
    "iPhone 13 Pro Max",
    "iPhone 13 Pro",
    "iPhone 13 mini",
    "iPhone 13",
    "iPhone 12 Pro Max",
    "iPhone 12 Pro",
    "iPhone 12 mini",
    "iPhone 12",
    "iPhone SE (2nd Gen)",
    "iPhone 11 Pro Max",
    "iPhone 11 Pro",
    "iPhone 11",
    "iPhone XS Max",
    "iPhone XS",
    "iPhone XR",
    "iPhone X",
    "iPhone 8 Plus",
    "iPhone 8",
    "iPhone 7 Plus",
    "iPhone 7",
    "Other iPhone",
  ],

  iPad: [
    "iPad Pro 13-inch (M4)",
    "iPad Pro 13-inch (M5)",
    "iPad Pro 11-inch (M4)",
    "iPad Pro 11-inch (M5)",
    "iPad Pro 13-inch (M4)",
    "iPad Pro 12.9-inch (6th Gen)",
    "iPad Pro 12.9-inch (5th Gen)",
    "iPad Pro 12.9-inch (4th Gen)",
    "iPad Pro 12.9-inch (3rd Gen)",
    "iPad Pro 11-inch (4th Gen)",
    "iPad Pro 11-inch (3rd Gen)",
    "iPad Pro 11-inch (2nd Gen)",
    "iPad Pro 11-inch (1st Gen)",
    "iPad (11th Gen)",
    "iPad (10th Gen)",
    "iPad (9th Gen)",
    "iPad (8th Gen)",
    "iPad (7th Gen)",
    "iPad (6th Gen)",
    "iPad (5th Gen)",
    "iPad Air 13-inch",
    "iPad Air 11-inch",
    "iPad Air (5th Gen)",
    "iPad Air (4th Gen)",
    "iPad Air (3rd Gen)",
    "iPad Air 2",
    "iPad mini (7th Gen)",
    "iPad mini (6th Gen)",
    "iPad mini (5th Gen)",
    "iPad Pro 13-inch",
    "iPad Pro 12.9-inch",
    "iPad Pro 11-inch",
    "iPad Pro 10.5-inch",
    "iPad Pro 9.7-inch",
    "Other iPad",
  ],

  MacBook: [
    "MacBook Air 13-inch (M5)",
    "MacBook Air 15-inch (M5)",
    "MacBook Air 13-inch (M4)",
    "MacBook Air 15-inch (M4)",
    "MacBook Air 13-inch (M3)",
    "MacBook Air 15-inch (M3)",
    "MacBook Air 15-inch (M2)",
    "MacBook Air 13-inch (M2)",
    "MacBook Air 13-inch (M1)",
    "MacBook Air (Intel)",
    "MacBook Pro 14-inch (M5)",
    "MacBook Pro 16-inch (M5)",
    "MacBook Pro 14-inch (M4)",
    "MacBook Pro 16-inch (M4)",
    "MacBook Pro 14-inch (M3)",
    "MacBook Pro 16-inch (M3)",
    "MacBook Pro 14-inch (M2)",
    "MacBook Pro 16-inch (M2)",
    "MacBook Pro 13-inch (M2)",
    "MacBook Pro 14-inch (M1)",
    "MacBook Pro 16-inch (M1)",
    "MacBook Pro 13-inch (M1)",
    "MacBook Pro (Intel)",
    "MacBook (12-inch)",
    "Other MacBook",
  ],

  "Apple Watch": [
    "Apple Watch Ultra 3",
    "Apple Watch Ultra 2",
    "Apple Watch Ultra",
    "Apple Watch Series 11",
    "Apple Watch Series 10",
    "Apple Watch Series 9",
    "Apple Watch Series 8",
    "Apple Watch Series 7",
    "Apple Watch Series 6",
    "Apple Watch Series 5",
    "Apple Watch Series 4",
    "Apple Watch SE",
    "Other Apple Watch",
  ],

  Other: ["Other Device"],
};

export default function QuoteForm() {
  const [device, setDevice] = useState("");
  const [modelNumber, setModelNumber] = useState("");

  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");

  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setStatus("sending");
    setMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    const quoteData = {
      name: formData.get("name"),
      phone: formData.get("phone"),
      email: formData.get("email"),
      city: formData.get("city"),
      zipCode: formData.get("zipCode"),
      servicePreference: formData.get("servicePreference"),
      device: formData.get("device"),
      model: formData.get("model"),
      modelNumber: formData.get("modelNumber"),
      repair: formData.get("repair"),
      description: formData.get("description"),
    };

    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(quoteData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Unable to send quote request."
        );
      }

      setStatus("success");

      setMessage(
        "Your quote request has been sent! We'll contact you as soon as possible."
      );

      form.reset();
      setDevice("");
      setModelNumber("");
    } catch (error) {
      console.error(error);

      setStatus("error");

      setMessage(
        "We couldn't send your request. Please try again or contact us directly."
      );
    }
  }

  return (
    <section
      id="quote"
      className="scroll-mt-28 bg-zinc-950 py-24 px-6 text-white"
    >
      <div className="max-w-3xl mx-auto">

        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          Get a Free Repair Quote
        </h2>

        <p className="text-zinc-400 text-center mb-8">
          Tell us about your device and we'll contact you as soon as possible.
        </p>

        <div className="mb-8 flex items-center justify-center gap-3 rounded-2xl border border-zinc-800 bg-zinc-900/80 px-5 py-4 text-zinc-300">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-red-500/25 bg-red-500/10 text-red-500">
            <CreditCard size={22} strokeWidth={1.8} aria-hidden="true" />
          </span>
          <p className="text-sm font-medium sm:text-base">
            Convenient payment options: We accept debit and credit cards.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-zinc-900 rounded-3xl p-6 md:p-10 border border-zinc-800 space-y-6"
        >

          <div>
            <label
              htmlFor="name"
              className="block text-sm font-semibold mb-2"
            >
              Full Name *
            </label>

            <input
              id="name"
              name="name"
              type="text"
              placeholder="Full Name"
              required
              autoComplete="name"
              className="w-full p-4 rounded-xl bg-zinc-800 border border-zinc-700 focus:border-red-500 outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="phone"
              className="block text-sm font-semibold mb-2"
            >
              Phone Number *
            </label>

            <input
              id="phone"
              name="phone"
              type="tel"
              placeholder="Phone Number"
              required
              autoComplete="tel"
              className="w-full p-4 rounded-xl bg-zinc-800 border border-zinc-700 focus:border-red-500 outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-sm font-semibold mb-2"
            >
              Email Address
            </label>

            <input
              id="email"
              name="email"
              type="email"
              placeholder="Email Address (Optional)"
              autoComplete="email"
              className="w-full p-4 rounded-xl bg-zinc-800 border border-zinc-700 focus:border-red-500 outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="city"
              className="block text-sm font-semibold mb-2"
            >
              City *
            </label>

            <input
              id="city"
              name="city"
              type="text"
              placeholder="City"
              required
              autoComplete="address-level2"
              className="w-full p-4 rounded-xl bg-zinc-800 border border-zinc-700 focus:border-red-500 outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="zipCode"
              className="block text-sm font-semibold mb-2"
            >
              ZIP Code *
            </label>

            <input
              id="zipCode"
              name="zipCode"
              type="text"
              inputMode="numeric"
              pattern="[0-9]{5}"
              maxLength={5}
              placeholder="ZIP Code"
              required
              autoComplete="postal-code"
              className="w-full p-4 rounded-xl bg-zinc-800 border border-zinc-700 focus:border-red-500 outline-none"
            />
          </div>

          {/* Service Preference */}

          <div>
            <label
              htmlFor="servicePreference"
              className="block text-sm font-semibold mb-2"
            >
              Preferred Service Option *
            </label>

            <select
              id="servicePreference"
              name="servicePreference"
              required
              defaultValue=""
              className="w-full p-4 rounded-xl bg-zinc-800 border border-zinc-700 focus:border-red-500 outline-none"
            >
              <option value="" disabled>
                Select Your Preferred Service
              </option>

              <option value="Mobile Service - Come to Me">
                Mobile Service — Come to Me
              </option>

              <option value="Meet-Up Service - Public Location">
                Meet-Up Service — Meet at a Public Location
              </option>

              <option value="Either Option Works">
                Either Option Works
              </option>
            </select>

            <p className="text-zinc-500 text-sm mt-3 leading-6">
              Meet-up repairs are arranged by appointment at an agreed-upon
              public location. Location and availability will be confirmed
              before your repair.
            </p>
          </div>

          <div>
            <label
              htmlFor="device"
              className="block text-sm font-semibold mb-2"
            >
              Device Type *
            </label>

            <select
              id="device"
              name="device"
              required
              value={device}
              onChange={(event) =>
                setDevice(event.target.value)
              }
              className="w-full p-4 rounded-xl bg-zinc-800 border border-zinc-700 focus:border-red-500 outline-none"
            >
              <option value="" disabled>
                Select Your Device
              </option>

              <option value="iPhone">iPhone</option>
              <option value="iPad">iPad</option>
              <option value="MacBook">MacBook</option>
              <option value="Apple Watch">Apple Watch</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {device && (
            <div>
              <label
                htmlFor="model"
                className="block text-sm font-semibold mb-2"
              >
                Device Model *
              </label>

              <select
                id="model"
                name="model"
                required
                defaultValue=""
                className="w-full p-4 rounded-xl bg-zinc-800 border border-zinc-700 focus:border-red-500 outline-none"
              >
                <option value="" disabled>
                  Select Your Model
                </option>

                {deviceModels[device]?.map((model) => (
                  <option key={model} value={model}>
                    {model}
                  </option>
                ))}
              </select>
            </div>
          )}

          {(device === "iPad" || device === "MacBook") && (
            <div className="rounded-2xl border border-red-500/25 bg-red-950/20 p-5">
              <label htmlFor="modelNumber" className="mb-2 block text-sm font-semibold">
                Model Number (A####) *
              </label>
              <input
                id="modelNumber"
                name="modelNumber"
                type="text"
                value={modelNumber}
                onChange={(event) => setModelNumber(event.target.value.toUpperCase())}
                pattern="A[0-9]{4}"
                maxLength={5}
                minLength={5}
                placeholder="Example: A####"
                title="Enter the model number starting with A followed by four numbers."
                required
                autoCapitalize="characters"
                className="w-full rounded-xl border border-zinc-700 bg-zinc-800 p-4 uppercase outline-none focus:border-red-500"
              />
              <p className="mt-3 text-sm leading-6 text-zinc-400">
                This number starts with A followed by four numbers (for example, A####). You can find it printed on the back of your iPad or MacBook.
              </p>
            </div>
          )}

          <div>
            <label
              htmlFor="repair"
              className="block text-sm font-semibold mb-2"
            >
              Repair Needed *
            </label>

            <input
              id="repair"
              name="repair"
              type="text"
              placeholder="Screen, Battery, Back Glass, LCD, etc."
              required
              className="w-full p-4 rounded-xl bg-zinc-800 border border-zinc-700 focus:border-red-500 outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="description"
              className="block text-sm font-semibold mb-2"
            >
              Tell Us More
            </label>

            <textarea
              id="description"
              name="description"
              rows={5}
              placeholder="Describe the issue..."
              className="w-full p-4 rounded-xl bg-zinc-800 border border-zinc-700 focus:border-red-500 outline-none resize-none"
            />
          </div>

          {message && (
            <div
              className={`rounded-xl p-4 text-center font-semibold ${
                status === "success"
                  ? "bg-green-950 border border-green-700 text-green-300"
                  : "bg-red-950 border border-red-700 text-red-300"
              }`}
            >
              {message}
            </div>
          )}

          <button
            type="submit"
            disabled={status === "sending"}
            className="w-full bg-red-600 hover:bg-red-700 disabled:bg-zinc-700 disabled:cursor-not-allowed py-4 rounded-xl font-bold text-lg transition"
          >
            {status === "sending"
              ? "Sending Quote Request..."
              : "Get My Free Quote"}
          </button>

          <p className="text-zinc-500 text-sm text-center">
            * Required fields
          </p>

        </form>
      </div>
    </section>
  );
}