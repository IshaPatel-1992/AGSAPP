


    
  
import React from "react";
import ChristmasImg from "../assets/Events/ChristmasNewYearParty.jpg";

const EVENT_START = "2026-12-24T18:30:00-07:00";
const EVENT_LISTING_END = Date.parse("2026-12-25T00:00:00-07:00");
const EVENT_EMAIL = "info@airdriegujaratisamaj.ca";

export default function EventsPage() {
  return (
    <section className="min-h-screen bg-[#f2f7f3] px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-center text-3xl font-bold text-[#164638] md:text-4xl">
          Upcoming Events
        </h1>

        {Date.now() >= EVENT_LISTING_END ? (
          <p className="mt-8 rounded-2xl bg-white p-8 text-center text-gray-700">
            No upcoming events at this time.
          </p>
        ) : (
          <article className="mt-8 grid overflow-hidden rounded-2xl bg-white shadow-md md:grid-cols-2">
            <div className="flex items-center justify-center bg-[#e7f0e9] p-4 sm:p-6">
              <img
                src={ChristmasImg}
                alt="AGS Christmas and New Year Party 2026 poster"
                className="h-auto w-full max-w-md object-contain"
              />
            </div>

            <div className="flex flex-col justify-center p-6 sm:p-8">
              <h2 className="text-2xl font-extrabold text-[#164638] sm:text-3xl">
                AGS Christmas &amp; New Year Party 2026
              </h2>
              <p className="mt-4 leading-7 text-gray-700">
                Celebrate with Airdrie Gujarati Samaj, family and friends.
                Enjoy dinner, festive music and an evening with DJ Vaibhav.
              </p>

              <div className="mt-6 rounded-xl bg-[#f2f7f3] p-5 text-gray-800">
                <p className="font-semibold">
                  <time dateTime={EVENT_START}>
                    Thursday, December 24, 2026 · 6:30 PM onwards
                  </time>
                </p>
                <p className="mt-3 font-semibold">We Rock The Spectrum</p>
                <p className="mt-1 text-sm">
                  440 28th St NE, Calgary, AB T2A 6T8
                </p>
              </div>

              <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-5 text-amber-950">
                <h3 className="text-lg font-bold">Online Booking Is Closed</h3>
                <p className="mt-2 text-sm leading-6">
                  This event has limited capacity. For ticket enquiries, email{" "}
                  <a
                    href={`mailto:${EVENT_EMAIL}`}
                    className="break-words font-semibold underline underline-offset-4"
                  >
                    {EVENT_EMAIL}
                  </a>
                  .
                </p>
              </div>
            </div>
          </article>
        )}
      </div>
    </section>
  );
}

