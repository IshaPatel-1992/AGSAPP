import React from "react";
import christmasBanner from "../assets/banners/ChristmasParty2026.png";

export default function Hero() {
  return (
    <section className="bg-[#f2f7f3]">
      {/* Christmas Website Banner */}
      <img
        src={christmasBanner}
        alt="AGS Christmas Eve Party 2026 — December 24, 6:30 PM onwards, featuring DJ Vaibhav"
        className="block h-auto w-full"
        fetchPriority="high"
        width={2344}
        height={746}
      />

      {/* Booking Status */}
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 md:py-8 lg:px-8">
        <div className="rounded-2xl border border-green-200 bg-white p-6 text-center shadow-md sm:p-8">
          <span className="inline-flex rounded-full bg-red-100 px-5 py-2 text-sm font-extrabold uppercase tracking-wide text-red-700">
            🎟️ Sold Out
          </span>

          <h1 className="mt-4 text-2xl font-extrabold text-[#164638] sm:text-3xl">
            Christmas Eve Party 2026 — Booking Closed
          </h1>

          <p className="mt-3 text-base leading-relaxed text-gray-700">
            All available spots for our Christmas Eve Party have been sold out.
            Online ticket sales are now closed.
          </p>

          <p className="mt-2 text-base text-gray-700">
            Thank you for your overwhelming response and continued support!
            We look forward to celebrating with you.
          </p>

          <p className="mt-5 text-sm text-gray-600">
            For any event enquiries, please contact{" "}
            <a
              href="mailto:info@airdriegujaratisamaj.ca"
              className="break-words font-semibold text-[#164638] underline underline-offset-4"
            >
              info@airdriegujaratisamaj.ca
            </a>
            .
          </p>

          <p className="mt-5 font-bold text-[#164638]">
            Let’s Grow Together, Let’s Glow Together.
          </p>
        </div>
      </div>
    </section>
  );
}