import React from "react";

export default function AnnouncementTicker() {
  const announcements = [
    "📢 Venue-wise SPOC Contact Details for Mid-Level Evaluation",
    "📅 Mid-Level Evaluation Schedule & Venue Details for Registered Teams – BPUT Hackathon 2025",
    "⬇️ Download Mid-Evaluation Result – Sharat Utsav 2025",
  ];

  return (
    <div className="w-full bg-gradient-to-r from-purple-800 to-pink-700 text-white overflow-hidden flex items-center">
      <div className="bg-yellow-400 text-black font-bold px-4 py-2 mr-4">
        LATEST
      </div>
      <div className="relative w-full overflow-hidden">
        <div className="whitespace-nowrap animate-scroll text-sm md:text-base">
          {announcements.map((text, i) => (
            <span key={i} className="mx-8">
              {text}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
