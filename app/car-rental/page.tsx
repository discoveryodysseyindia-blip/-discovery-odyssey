
"use client";

import { useState, type FormEvent, type SyntheticEvent } from "react";

const whatsapp = "https://wa.me/919363299103";

const vehicles = [
  { name: "Sedan", seats: "Comfortable car", category: "Cars", image: "/vehicles/sedan.jpg" },
  { name: "MUV", seats: "Family travel", category: "SUVs", image: "/vehicles/muv.jpg" },
  { name: "Innova Crysta", seats: "Premium MUV", category: "SUVs", image: "/vehicles/crysta.jpg" },
  { name: "Innova Hycross", seats: "Premium MUV", category: "SUVs", image: "/vehicles/hycross.jpg" },
  { name: "Tempo Traveller", seats: "08 Seater", category: "Tempo", image: "/vehicles/tempo-08.jpg" },
  { name: "Tempo Traveller", seats: "11 Seater", category: "Tempo", image: "/vehicles/tempo-11.jpg" },
  { name: "Tempo Traveller", seats: "14 Seater", category: "Tempo", image: "/vehicles/tempo-14.jpg" },
  { name: "Maharaja Tempo Traveller", seats: "08 Seater", category: "Tempo", image: "/vehicles/maharaja-08.jpg" },
  { name: "Luxury Urbania", seats: "08 Seater", category: "Urbania", image: "/vehicles/urbania-08.jpg" },
  { name: "Luxury Urbania", seats: "12 Seater", category: "Urbania", image: "/vehicles/urbania-12.jpg" },
  { name: "Mini Coach", seats: "18 Seater", category: "Coaches", image: "/vehicles/mini-coach-18.jpg" },
  { name: "Mini Coach", seats: "22 Seater", category: "Coaches", image: "/vehicles/mini-coach-22.jpg" },
  { name: "Mini Coach", seats: "25 Seater", category: "Coaches", image: "/vehicles/mini-coach-25.jpg" },
  { name: "Large Coach", seats: "30 Seater", category: "Coaches", image: "/vehicles/large-coach-30.jpg" },
  { name: "Large Coach", seats: "35 Seater", category: "Coaches", image: "/vehicles/large-coach-35.jpg" },
  { name: "Large Coach", seats: "40 Seater", category: "Coaches", image: "/vehicles/large-coach-40.jpg" },
  { name: "Volvo Coach", seats: "49 Seater", category: "Coaches", image: "/vehicles/volvo-49.jpg" },
];

const categories = ["All", "Cars", "SUVs", "Tempo", "Urbania", "Coaches"];

const reasons = [
  {
    icon: "🚘",
    title: "Wide Vehicle Fleet",
    description: "Vehicles for individuals, families and large groups.",
  },
  {
    icon: "🛣️",
    title: "Reliable Travel",
    description: "Convenient transport for local and outstation journeys.",
  },
  {
    icon: "📍",
    title: "Multiple Destinations",
    description: "Travel across South India and destinations beyond.",
  },
  {
    icon: "🤝",
    title: "Personal Assistance",
    description: "Friendly support for your booking and travel needs.",
  },
];

function handleImageError(event: SyntheticEvent<HTMLImageElement>) {
  const image = event.currentTarget;
  image.onerror = null;
  image.src = "/logo.jpg";
}

export default function CarRentalPage() {
  const [filter, setFilter] = useState("All");

  const filteredVehicles =
    filter === "All"
      ? vehicles
      : vehicles.filter((vehicle) => vehicle.category === filter);

  function handleBooking(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const data = new FormData(event.currentTarget);

    const message = `CAR RENTAL ENQUIRY

Name: ${data.get("name")}
Mobile: ${data.get("phone")}
Vehicle: ${data.get("vehicle")}
Pickup Location: ${data.get("pickup")}
Destination: ${data.get("destination")}
Travel Date: ${data.get("date")}
Passengers: ${data.get("passengers")}
Trip Type: ${data.get("trip")}
Requirements: ${data.get("message")}`;

    window.open(
      `${whatsapp}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  }

  return (
    <main className="min-h-screen bg-white font-sans text-slate-800">
      {/* HEADER */}
      <header className="sticky top-0 z-50 bg-gradient-to-r from-blue-950 via-blue-800 to-sky-600 px-5 py-3 text-white shadow-lg md:px-12">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
          <a href="/" className="flex items-center gap-3">
            <img
              src="/logo.jpg"
              alt="Discovery Odyssey Travel Group"
              className="h-14 w-auto rounded bg-white p-1 object-contain"
            />

            <span className="max-w-[180px] text-sm font-extrabold leading-tight md:text-base">
              DISCOVERY ODYSSEY
              <span className="block text-xs font-medium tracking-widest text-sky-200">
                TRAVEL GROUP
              </span>
            </span>
          </a>

          <nav className="flex flex-wrap items-center gap-x-5 gap-y-3 text-sm font-semibold">
            <a href="/" className="transition hover:text-sky-200">
              Home
            </a>
            <a href="/#destinations" className="transition hover:text-sky-200">
              Destinations
            </a>
            <a href="/#tours" className="transition hover:text-sky-200">
              Packages
            </a>
            <a href="/car-rental" className="text-sky-200">
              Car Rental
            </a>
            <a href="/#about" className="transition hover:text-sky-200">
              About Us
            </a>
            <a href="/#enquiry" className="transition hover:text-sky-200">
              Contact
            </a>

            <a
              href="#booking"
              className="rounded-full bg-white px-5 py-2.5 font-bold text-blue-900 transition hover:bg-sky-100"
            >
              Book a Vehicle
            </a>
          </nav>
        </div>
      </header>

      {/* HERO BANNER */}
      <section className="bg-white px-5 py-10 md:px-12 md:py-12">
        <div className="mx-auto grid max-w-7xl items-center gap-8 overflow-hidden rounded-3xl bg-gradient-to-r from-blue-950 to-blue-800 p-6 text-white shadow-xl md:grid-cols-2 md:p-10">
          <div className="py-3">
            <p className="font-bold uppercase tracking-[0.2em] text-sky-300">
              Travel in Comfort
            </p>

            <h1 className="mt-5 text-4xl font-extrabold leading-tight md:text-5xl">
              Your Journey,
              <span className="mt-2 block text-sky-300">
                Our Vehicles.
              </span>
            </h1>

            <p className="mt-5 max-w-lg leading-7 text-blue-100">
              From comfortable family cars to luxury coaches, choose the
              right vehicle for your next journey with Discovery Odyssey
              Travel Group.
            </p>

            <div className="mt-7 flex flex-wrap gap-4">
              <a
                href="#vehicles"
                className="rounded-full bg-white px-7 py-3 font-bold text-blue-950 transition hover:bg-sky-100"
              >
                Explore Vehicles →
              </a>

              <a
                href="#booking"
                className="rounded-full border border-white px-7 py-3 font-bold text-white transition hover:bg-white hover:text-blue-950"
              >
                Book Now
              </a>
            </div>

            <p className="mt-6 text-sm text-blue-200">
              Cars · SUVs · Tempo Travellers · Urbania · Coaches
            </p>
          </div>

          <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-blue-950 shadow-lg">
            <img
              src="/vehicles/volvo-49.jpg"
              alt="Luxury coach rental"
              onError={handleImageError}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* VEHICLE FLEET */}
      <section id="vehicles" className="bg-slate-50 px-6 py-16 md:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 text-center">
            <p className="font-bold uppercase tracking-[0.2em] text-blue-700">
              Find the Right Ride
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-blue-950 md:text-4xl">
              Our Vehicle Fleet
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-slate-600">
              Choose from our range of vehicles for family holidays,
              group tours, business travel and special journeys.
            </p>
          </div>

          {/* CATEGORY FILTERS */}
          <div className="mb-10 flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={filter === category}
                onClick={() => setFilter(category)}
                className={`rounded-full px-6 py-2.5 text-sm font-bold transition ${
                  filter === category
                    ? "bg-blue-900 text-white shadow-md"
                    : "border border-slate-200 bg-white text-slate-700 hover:border-blue-700 hover:text-blue-800"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* VEHICLE CARDS */}
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {filteredVehicles.map((vehicle) => (
              <article
                key={vehicle.image}
                className="group overflow-hidden rounded-2xl bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="h-56 overflow-hidden bg-slate-200">
                  <img
                    src={vehicle.image}
                    alt={`${vehicle.name} ${vehicle.seats}`}
                    loading="lazy"
                    decoding="async"
                    onError={handleImageError}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-xl font-bold text-blue-950">
                      {vehicle.name}
                    </h3>

                    <span className="shrink-0 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-800">
                      {vehicle.category}
                    </span>
                  </div>

                  <p className="mt-2 text-sm text-slate-600">
                    {vehicle.seats}
                  </p>

                  <a
                    href={`${whatsapp}?text=${encodeURIComponent(
                      `Hello Discovery Odyssey Travel Group, I would like to enquire about ${vehicle.name} - ${vehicle.seats}. Please share availability and rental details.`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 inline-block font-bold text-blue-700 transition hover:text-sky-600"
                  >
                    Enquire on WhatsApp →
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-white px-6 py-16 md:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 text-center">
            <p className="font-bold uppercase tracking-[0.2em] text-blue-700">
              Travel With Confidence
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-blue-950 md:text-4xl">
              Why Choose Discovery Odyssey?
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map((reason) => (
              <article
                key={reason.title}
                className="rounded-2xl border border-slate-100 bg-slate-50 p-6 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="text-4xl">{reason.icon}</div>

                <h3 className="mt-4 font-bold text-blue-950">
                  {reason.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {reason.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* BOOKING FORM */}
      <section id="booking" className="bg-slate-50 px-6 py-16 md:px-12">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
          <div>
            <p className="font-bold uppercase tracking-[0.2em] text-blue-700">
              Let's Get Started
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-blue-950 md:text-4xl">
              Book Your Vehicle
            </h2>

            <p className="mt-5 leading-7 text-slate-600">
              Share your journey details with us. Our team will contact
              you through WhatsApp with availability and rental details.
            </p>

            <div className="mt-8 space-y-4 text-slate-700">
              <p>
                <strong>WhatsApp:</strong> +91 9363299103
              </p>
              <p>
                <strong>Email:</strong> discoveryodyssey.india@gmail.com
              </p>
              <p>
                <strong>Service:</strong> Cars, SUVs, Tempo Travellers,
                Urbania and Coaches
              </p>
            </div>
          </div>

          <form
            onSubmit={handleBooking}
            className="space-y-5 rounded-2xl bg-white p-6 shadow-sm md:p-8"
          >
            <input
              name="name"
              required
              placeholder="Your Name *"
              className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-blue-600"
            />

            <input
              name="phone"
              type="tel"
              required
              placeholder="Mobile / WhatsApp Number *"
              className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-blue-600"
            />

            <select
              name="vehicle"
              required
              defaultValue=""
              className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-blue-600"
            >
              <option value="" disabled>
                Select a Vehicle *
              </option>
              {vehicles.map((vehicle) => (
                <option
                  key={vehicle.image}
                  value={`${vehicle.name} - ${vehicle.seats}`}
                >
                  {vehicle.name} - {vehicle.seats}
                </option>
              ))}
            </select>

            <div className="grid gap-5 sm:grid-cols-2">
              <input
                name="pickup"
                required
                placeholder="Pickup Location *"
                className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-blue-600"
              />

              <input
                name="destination"
                required
                placeholder="Destination *"
                className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-blue-600"
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <input
                name="date"
                type="date"
                required
                className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-blue-600"
              />

              <input
                name="passengers"
                type="number"
                min="1"
                required
                placeholder="Number of Passengers *"
                className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-blue-600"
              />
            </div>

            <select
              name="trip"
              defaultValue="One Way"
              className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-blue-600"
            >
              <option>One Way</option>
              <option>Round Trip</option>
              <option>Local Rental</option>
              <option>Airport Transfer</option>
              <option>Multi-Day Tour</option>
            </select>

            <textarea
              name="message"
              rows={4}
              placeholder="Additional requirements..."
              className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-blue-600"
            />

            <button
              type="submit"
              className="w-full rounded-full bg-blue-900 px-6 py-4 font-bold text-white transition hover:bg-blue-700"
            >
              Send Enquiry on WhatsApp →
            </button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-blue-950 px-6 py-12 text-white md:px-12">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">
          <div>
            <img
              src="/logo.jpg"
              alt="Discovery Odyssey Travel Group"
              className="mb-5 h-16 w-auto rounded bg-white p-2 object-contain"
            />

            <h3 className="text-xl font-extrabold">
              Discovery Odyssey Travel Group
            </h3>

            <p className="mt-4 leading-7 text-blue-200">
              Your trusted travel partner worldwide. Discover the world.
              Create memories.
            </p>
          </div>

          <div>
            <h3 className="mb-5 text-lg font-bold text-sky-300">
              Quick Links
            </h3>

            <ul className="space-y-3 text-blue-100">
              <li><a href="/" className="hover:text-sky-300">Home</a></li>
              <li><a href="/#destinations" className="hover:text-sky-300">Destinations</a></li>
              <li><a href="/#tours" className="hover:text-sky-300">Tour Packages</a></li>
              <li><a href="/car-rental" className="hover:text-sky-300">Car Rental</a></li>
              <li><a href="/#about" className="hover:text-sky-300">About Us</a></li>
              <li><a href="/#enquiry" className="hover:text-sky-300">Contact</a></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-lg font-bold text-sky-300">
              Contact Us
            </h3>

            <p className="leading-7 text-blue-100">
              +91 9363299103
              <br />
              discoveryodyssey.india@gmail.com
              <br />
              R1 Marigold Plot, Abi Ave St, Srivari Nagar,
              Singaperumal Koil, Maraimalai Nagar,
              Tamil Nadu 603204, India.
            </p>

            <div className="mt-5 flex flex-wrap gap-5">
              <a
                href="https://www.instagram.com/discovery_odyssey_travel/"
                target="_blank"
                rel="noreferrer"
                className="text-sky-300 hover:text-white"
              >
                Instagram
              </a>

              <a
                href="https://share.google/hNwp3v0rejsRNrQzh"
                target="_blank"
                rel="noreferrer"
                className="text-sky-300 hover:text-white"
              >
                Google Business
              </a>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-7xl border-t border-white/20 pt-6 text-center text-sm text-blue-200">
          © 2026 Discovery Odyssey Travel Group. All rights reserved.
        </div>
      </footer>

      {/* FLOATING WHATSAPP */}
      <a
        href={whatsapp}
        target="_blank"
        rel="noreferrer"
        aria-label="Contact us on WhatsApp"
        className="fixed bottom-6 right-6 z-50 rounded-full bg-green-500 px-6 py-4 font-bold text-white shadow-xl transition hover:scale-105"
      >
        WhatsApp
      </a>
    </main>
  );
}
