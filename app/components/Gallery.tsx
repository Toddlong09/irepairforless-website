"use client";

import { useState } from "react";
import Image from "next/image";

export default function Gallery() {
  const [showAll, setShowAll] = useState(false);

  const repairs = [
    {
      image: "/images/repairs/11 Pro Max Back Glass.JPG",
      title: "iPhone 11 Pro Max Back Glass",
      description: "Professional back glass replacement.",
    },
    {
      image: "/images/repairs/14 Pro Back Glass.JPG",
      title: "iPhone 14 Pro Back Glass",
      description: "Damaged rear glass professionally replaced.",
    },
    {
      image: "/images/repairs/Back Glass.JPG",
      title: "Back Glass Replacement",
      description: "Professional back glass repair.",
    },
    {
      image: "/images/repairs/Battery Replacement.JPEG",
      title: "Battery Replacement",
      description: "Battery replaced for improved performance.",
    },
    {
      image: "/images/repairs/Before And After Back Glass.JPEG",
      title: "Back Glass Before & After",
      description: "Before and after back glass replacement.",
    },
    {
      image: "/images/repairs/ECB103E4-A3B0-4042-910D-27E1ECCCB212.JPG",
      title: "Device Repair",
      description: "Professional device repair by iRepairForLess.",
    },
    {
      image: "/images/repairs/Glass Display Replacement.JPG",
      title: "Glass Display Replacement",
      description: "Damaged display professionally replaced.",
    },
    {
      image: "/images/repairs/Green Back Glass Replacement.JPEG",
      title: "Green Back Glass Replacement",
      description: "Damaged back glass restored.",
    },
    {
      image: "/images/repairs/iPad 9th Gen LCD And Glass Replacement.JPG",
      title: "iPad 9th Gen LCD & Glass",
      description: "LCD and glass replacement completed.",
    },
    {
      image: "/images/repairs/iPad 10 Glass Replacement.JPEG",
      title: "iPad 10 Glass Replacement",
      description: "Cracked iPad glass professionally replaced.",
    },
    {
      image: "/images/repairs/iPad 10 LCD Replacement.JPEG",
      title: "iPad 10 LCD Replacement",
      description: "Damaged LCD restored with a new display.",
    },
    {
      image: "/images/repairs/iPad Before And After.JPG",
      title: "iPad Before & After",
      description: "Cracked iPad restored to like-new condition.",
    },
    {
      image: "/images/repairs/Ipad.JPG",
      title: "iPad Repair",
      description: "Professional iPad repair completed.",
    },
    {
      image: "/images/repairs/iPhone 12 Pro Max Back Glass Replacement.JPG",
      title: "iPhone 12 Pro Max Back Glass",
      description: "Professional rear glass replacement.",
    },
    {
      image: "/images/repairs/iPhone 13 Back Glass.JPEG",
      title: "iPhone 13 Back Glass",
      description: "Damaged back glass professionally replaced.",
    },
    {
      image: "/images/repairs/iPhone 13 Pro Max Back Glass Replacement.JPEG",
      title: "iPhone 13 Pro Max Back Glass",
      description: "Back glass restored to like-new condition.",
    },
    {
      image: "/images/repairs/iPhone 15 Pro Back Glass Replacement.JPEG",
      title: "iPhone 15 Pro Back Glass",
      description: "Professional back glass replacement.",
    },
    {
      image: "/images/repairs/Iphone Restore.JPG",
      title: "iPhone Restore",
      description: "Device successfully restored.",
    },
    {
      image: "/images/repairs/iPhone XR Backglass Replacement.JPEG",
      title: "iPhone XR Back Glass",
      description: "Damaged rear glass professionally replaced.",
    },
    {
      image: "/images/repairs/iPhone XR Screen Replacement.JPEG",
      title: "iPhone XR Screen Replacement",
      description: "Broken display professionally replaced.",
    },
    {
      image: "/images/repairs/LCD iPhone Repair.JPG",
      title: "iPhone LCD Repair",
      description: "Damaged LCD professionally repaired.",
    },
    {
      image: "/images/repairs/LCD Replacement.JPEG",
      title: "LCD Replacement",
      description: "Display restored with a replacement LCD.",
    },
    {
      image: "/images/repairs/OEM Back Glass.JPEG",
      title: "OEM Back Glass Replacement",
      description: "Professional back glass replacement.",
    },
    {
      image: "/images/repairs/Screen Replacement And iTunes Restore.JPEG",
      title: "Screen Replacement & Restore",
      description: "Screen replacement and device restore completed.",
    },
    {
      image: "/images/repairs/Severly Damaged Glass Replacement.JPG",
      title: "Severely Damaged Screen Repair",
      description: "Heavily damaged glass successfully replaced.",
    },
    {
      image: "/images/repairs/White XR Back Glass.JPG",
      title: "White iPhone XR Back Glass",
      description: "Back glass professionally restored.",
    },
  ];

  const visibleRepairs = showAll ? repairs : repairs.slice(0, 6);

  return (
    <section id="gallery" className="bg-zinc-950 py-24 px-6">
      <div className="max-w-7xl mx-auto">

        <h2 className="text-4xl md:text-5xl font-bold text-center text-white mb-4">
          Our Repair Work
        </h2>

        <p className="text-zinc-400 text-center max-w-2xl mx-auto mb-12">
          Check out some of the real devices repaired by iRepairForLess.
        </p>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {visibleRepairs.map((repair, index) => (
            <div
              key={repair.image}
              className="bg-zinc-900 rounded-2xl overflow-hidden shadow-lg border border-zinc-800 hover:border-red-500/40 hover:shadow-red-500/20 transition-all duration-300 hover:-translate-y-1"
            >

              <div className="relative w-full h-80 bg-black">
                <Image
                  src={repair.image}
                  alt={repair.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-contain p-2"
                />
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2">
                  {repair.title}
                </h3>

                <p className="text-zinc-400">
                  {repair.description}
                </p>
              </div>

            </div>
          ))}
        </div>

        {repairs.length > 6 && (
          <div className="flex justify-center mt-12">
            <button
              type="button"
              onClick={() => setShowAll((current) => !current)}
              className="bg-red-600 hover:bg-red-700 text-white font-bold px-8 py-4 rounded-full transition-all duration-300 hover:scale-105"
            >
              {showAll ? "Show Less" : "See More Repairs"}
            </button>
          </div>
        )}

      </div>
    </section>
  );
}