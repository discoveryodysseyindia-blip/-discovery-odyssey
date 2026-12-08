
"use client";

import type { FormEvent, SyntheticEvent } from "react";

const whatsapp = "https://wa.me/919363299103";

const address =
  "R1 Marigold Plot, Abi Ave St, Srivari Nagar, Singaperumal Koil, Maraimalai Nagar, Tamil Nadu 603204";

const features = [
  {
    icon: "✈",
    title: "Customized Tours",
    description: "Travel plans designed around your interests and budget.",
  },
  {
    icon: "🏨",
    title: "Quality Hotels",
    description: "Comfortable stays and carefully selected accommodation.",
  },
  {
    icon: "🚐",
    title: "Reliable Transport",
    description: "Convenient vehicles for comfortable journeys.",
  },
  {
    icon: "🤝",
    title: "Personal Assistance",
    description: "Friendly support throughout your travel experience.",
  },
];

const destinations = [
  {
    title: "Kerala",
    description: "Munnar, Alleppey, Thekkady and more.",
    image:
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=900",
  },
  {
    title: "Tamil Nadu",
    description: "Temples, heritage and beautiful hill stations.",
    image:
      "https://images.unsplash.com/photo-1606293926075-69a00dbfde81?w=900",
  },
  {
    title: "Karnataka",
    description: "Mysore, Coorg, Bangalore and more.",
    image:
      "https://images.unsplash.com/photo-1665910690886-45a9b58cf897?auto=format&fit=crop&fm=jpg&ixid=NHwxMjA3fDA%3D&ixlib=rb-4.1.0&q=60&w=3000",
  },
  {
    title: "Domestic Tours",
    description: "Explore India's beautiful destinations.",
    image:
      "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=900",
  },
];

const tours = [
  {
    title: "Tamil Nadu Temple Tours",
    description:
      "Explore Pancha Boothasthalam, Arupadai Veedu, Navagraha and Divyadesam temple tours.",
    image:
      "https://images.unsplash.com/photo-1606293926075-69a00dbfde81?w=900",
  },
  {
    title: "Pilgrimage Tour Packages",
    description:
      "Sacred journeys across India including Varanasi, Ayodhya and Rameswaram.",
    image:
      "https://images.pexels.com/photos/23914402/pexels-photo-23914402.jpeg",
  },
  {
    title: "Kerala Holiday Packages",
    description:
      "Discover Munnar, Alleppey backwaters and beautiful Kerala destinations.",
    image:
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=900",
  },
  {
    title: "Tamil Nadu Hill Stations",
    description:
      "Enjoy refreshing holidays in Ooty, Kodaikanal, Yercaud and Coonoor.",
    image:
      "https://images.unsplash.com/photo-1472396961693-142e6e269027?w=900",
  },
  {
    title: "Domestic Tour Packages",
    description:
      "Explore India's beautiful destinations and memorable holidays.",
    image:
      "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=900",
  },
  {
    title: "International Tour Packages",
    description:
      "Discover exciting international destinations and experiences.",
    image:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=900",
  },
  {
    title: "Desert Tour Packages",
    description:
      "Explore Rajasthan's golden deserts, royal forts and cultural heritage.",
    image:
      "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=900",
  },
  {
    title: "Family & Honeymoon Holidays",
    description:
      "Create special memories with personalized family and romantic holidays.",
    image:
      "https://images.unsplash.com/photo-1511895426328-dc8714191300?w=900",
  },
];

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Destinations", href: "#destinations" },
  { name: "Tour Packages", href: "/tour-packages" },
  { name: "Car Rental", href: "/car-rental" },
  { name: "About Us", href: "#about" },
  { name: "Contact", href: "#enquiry" },
];

function handleImageError(event: SyntheticEvent<HTMLImageElement>) {
  event.currentTarget.style.display = "none";
}

export default function Home() {
  function submitEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const data = new FormData(event.currentTarget);

    const message = `Travel Enquiry
Name: ${data.get("name")}
Mobile: ${data.get("phone")}
Destination: ${data.get("destination")}
Travel Date: ${data.get("date")}
Travellers: ${data.get("travellers")}
Message: ${data.get("message")}`;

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

          <a href="#home" className="flex items-center gap-3">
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
            {navLinks.map(({ href, name }) => (
              <a
                key={name}
                href={href}
                className="transition hover:text-sky-200"
              >
                {name}
              </a>
            ))}

            <a
              href={whatsapp}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-white px-5 py-2.5 font-bold text-blue-900 transition hover:bg-sky-100"
            >
              Plan Your Trip
            </a>
          </nav>
        </div>
      </header>

      {/* COMPACT VIDEO BANNER */}
      <section id="home" className="bg-white px-5 py-12 md:px-12">
        <div className="mx-auto grid max-w-7xl items-center gap-8 overflow-hidden rounded-3xl bg-gradient-to-r from-blue-950 to-blue-800 p-6 text-white shadow-xl md:grid-cols-2 md:p-10">

          <div className="py-3">
            <p className="font-bold uppercase tracking-[0.2em] text-sky-300">
              Discover. Explore. Experience.
            </p>

            <h1 className="mt-5 text-4xl font-extrabold leading-tight md:text-5xl">
              Explore the World.
              <span className="mt-2 block text-sky-300">
                Create Memories.
              </span>
            </h1>

            <p className="mt-5 max-w-lg leading-7 text-blue-100">
              Discover beautiful destinations, thoughtfully planned holidays
              and unforgettable travel experiences with Discovery Odyssey
              Travel Group.
            </p>

            <div className="mt-7 flex flex-wrap gap-4">
              <a
                href="#tours"
                className="rounded-full bg-white px-7 py-3 font-bold text-blue-950 transition hover:bg-sky-100"
              >
                Explore Packages →
              </a>

              <a
                href="#enquiry"
                className="rounded-full border border-white px-7 py-3 font-bold text-white transition hover:bg-white hover:text-blue-950"
              >
                Contact Us
              </a>
            </div>
          </div>

          {/* VIDEO BANNER */}
          <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-blue-950 shadow-lg">
            <video
              className="absolute inset-0 h-full w-full object-cover"
              src="/videos/travel-banner.mp4"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster="/logo.jpg"
            />
          </div>

        </div>
      </section>

      {/* POPULAR DESTINATIONS */}
      <section id="destinations" className="bg-slate-50 px-6 py-16 md:px-12">
        <div className="mx-auto max-w-7xl">

          <div className="mb-10 text-center">
            <p className="font-bold uppercase tracking-[0.2em] text-blue-700">
              Explore Beautiful Places
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-blue-950 md:text-4xl">
              Popular Destinations
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-slate-600">
              Discover memorable experiences across South India and beyond.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {destinations.map((destination) => (
              <article
                key={destination.title}
                className="group overflow-hidden rounded-2xl bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="h-52 overflow-hidden bg-slate-200">
                  <img
                    src={destination.image}
                    alt={destination.title}
                    loading="lazy"
                    decoding="async"
                    onError={handleImageError}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="p-5">
                  <h3 className="text-xl font-bold text-blue-950">
                    {destination.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {destination.description}
                  </p>

                  <a
                    href={`${whatsapp}?text=${encodeURIComponent(
                      `Hello, I would like to know more about ${destination.title} tour packages.`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-block font-bold text-blue-700 hover:text-sky-600"
                  >
                    Enquire Now →
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* TOUR PACKAGES */}
      <section id="tours" className="bg-white px-6 py-16 md:px-12">
        <div className="mx-auto max-w-7xl">

          <div className="mb-10 text-center">
            <p className="font-bold uppercase tracking-[0.2em] text-blue-700">
              Find Your Next Holiday
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-blue-950 md:text-4xl">
              Our Tour Packages
            </h2>
          </div>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {tours.map((tour) => (
              <article
                key={tour.title}
                className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="h-48 overflow-hidden bg-slate-200">
                  <img
                    src={tour.image}
                    alt={tour.title}
                    loading="lazy"
                    decoding="async"
                    onError={handleImageError}
                    className="h-full w-full object-cover transition duration-500 hover:scale-105"
                  />
                </div>

                <div className="p-5">
                  <h3 className="text-lg font-bold text-blue-950">
                    {tour.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {tour.description}
                  </p>

                  <a
                    href={`${whatsapp}?text=${encodeURIComponent(
                      `Hello Discovery Odyssey, I am interested in ${tour.title}. Please share the details.`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 inline-block font-bold text-blue-700 hover:text-sky-600"
                  >
                    Enquire Now →
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-slate-50 px-6 py-14 md:px-12">
        <div className="mx-auto max-w-7xl">

          <div className="mb-9 text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700">
              Travel With Confidence
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-blue-950 md:text-4xl">
              Why Choose Discovery Odyssey?
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-2xl border border-slate-100 bg-white p-6 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="text-4xl">{feature.icon}</div>

                <h3 className="mt-4 font-bold text-blue-950">
                  {feature.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMPACT CAR RENTAL */}
      <section className="bg-blue-950 px-5 py-8 md:px-12">
        <div className="mx-auto grid max-w-7xl items-center gap-6 overflow-hidden rounded-2xl bg-blue-900 md:grid-cols-[1.2fr_0.8fr]">

          <div className="px-6 py-7 md:px-10">
            <p className="text-sm font-bold uppercase tracking-widest text-sky-300">
              Travel in Comfort
            </p>

            <h2 className="mt-3 text-2xl font-extrabold md:text-3xl">
              Car Rental Services
            </h2>

            <p className="mt-3 max-w-lg text-sm leading-6 text-blue-100">
              Comfortable cars, SUVs, Tempo Travellers, Luxury Urbania
              and spacious coaches for your journeys.
            </p>

            <a
              href="/car-rental"
              className="mt-5 inline-block rounded-full bg-white px-6 py-3 text-sm font-bold text-blue-950 transition hover:bg-sky-100"
            >
              Explore Our Vehicles →
            </a>
          </div>

          <div className="h-48 overflow-hidden md:h-56">
            <img
              src="/vehicles/tempo-14.jpg"
              alt="Tempo Traveller rental"
              loading="lazy"
              decoding="async"
              onError={handleImageError}
              className="h-full w-full object-cover"
            />
          </div>

        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="bg-white px-6 py-16 md:px-12">
        <div className="mx-auto max-w-5xl text-center">

          <p className="font-bold uppercase tracking-widest text-blue-700">
            About Discovery Odyssey
          </p>

          <h2 className="mt-3 text-3xl font-extrabold text-blue-950 md:text-4xl">
            Your Trusted Travel Partner
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600">
            At Discovery Odyssey Travel Group, we believe every journey
            should be meaningful and memorable. From spiritual temple tours
            and relaxing holidays to family vacations and international
            travel, we help you discover destinations with care and
            personal attention.
          </p>
        </div>
      </section>

      {/* ENQUIRY */}
      <section id="enquiry" className="bg-slate-50 px-6 py-16 md:px-12">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">

          <div>
            <p className="font-bold uppercase tracking-widest text-blue-700">
              Let's Get Started
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-blue-950 md:text-4xl">
              Plan Your Next Journey
            </h2>

            <p className="mt-5 leading-7 text-slate-600">
              Tell us where you would like to go. Our team will be happy
              to assist you with your travel plans.
            </p>

            <div className="mt-8 space-y-4 text-slate-700">
              <p>
                <strong>WhatsApp:</strong> +91 9363299103
              </p>

              <p>
                <strong>Email:</strong>{" "}
                discoveryodyssey.india@gmail.com
              </p>

              <p>
                <strong>Office:</strong> {address}
              </p>
            </div>
          </div>

          <form
            onSubmit={submitEnquiry}
            className="space-y-5 rounded-2xl bg-white p-6 shadow-sm md:p-8"
          >
            <input
              name="name"
              required
              placeholder="Your Name *"
              className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 outline-none focus:border-blue-600"
            />

            <input
              name="phone"
              type="tel"
              required
              placeholder="Mobile / WhatsApp Number *"
              className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 outline-none focus:border-blue-600"
            />

            <input
              name="destination"
              required
              placeholder="Preferred Destination *"
              className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 outline-none focus:border-blue-600"
            />

            <div className="grid gap-5 sm:grid-cols-2">
              <input
                name="date"
                type="date"
                className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 outline-none focus:border-blue-600"
              />

              <input
                name="travellers"
                type="number"
                min="1"
                placeholder="Travellers"
                className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 outline-none focus:border-blue-600"
              />
            </div>

            <textarea
              name="message"
              rows={4}
              placeholder="Tell us about your travel requirements..."
              className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 outline-none focus:border-blue-600"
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

      {/* OFFICE LOCATION */}
      <section id="location" className="bg-white px-6 py-14 md:px-12">
        <div className="mx-auto max-w-7xl">

          <h2 className="mb-6 text-center text-3xl font-extrabold text-blue-950">
            Visit Our Office
          </h2>

          <iframe
            src={`https://maps.google.com/maps?q=${encodeURIComponent(
              address
            )}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
            width="100%"
            height="350"
            style={{ border: 0 }}
            loading="lazy"
            allowFullScreen
            title="Discovery Odyssey Travel Group Office"
            className="rounded-2xl shadow-md"
          />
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
              {navLinks.map(({ href, name }) => (
                <li key={name}>
                  <a href={href} className="hover:text-sky-300">
                    {name}
                  </a>
                </li>
              ))}

              <li>
                <a href="#location" className="hover:text-sky-300">
                  Our Location
                </a>
              </li>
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
              {address}, India.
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
