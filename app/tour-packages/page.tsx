
"use client";

import Link from "next/link";

const packages = [
  {
    title: "Kerala Tour Packages",
    description:
      "Explore beautiful hill stations, peaceful backwaters, beaches and nature in God's Own Country.",
    image:
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=900",
    href: "/tour-packages/kerala",
    places: "Munnar • Alleppey • Thekkady • Wayanad",
  },
  {
    title: "Tamil Nadu Tour Packages",
    description:
      "Discover ancient temples, hill stations, cultural heritage and beautiful coastal destinations.",
    image:
      "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=900",
    href: "/tour-packages/tamil-nadu",
    places: "Ooty • Kodaikanal • Madurai • Rameswaram",
  },
  {
    title: "Karnataka Tour Packages",
    description:
      "Experience scenic coffee plantations, heritage cities, waterfalls and beautiful landscapes.",
    image: "https://images.pexels.com/photos/5480518/pexels-photo-5480518.jpeg?cs=srgb&dl=pexels-pranavsinh232-5480518.jpg&fm=jpg",
    href: "/tour-packages/karnataka",
    places: "Coorg • Mysore • Chikmagalur • Hampi",
  },
  {
    title: "Domestic Tour Packages",
    description:
      "Explore India's diverse destinations with comfortable travel arrangements and memorable experiences.",
    image:
      "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?w=900",
    href: "/tour-packages/domestic-tours",
    places: "Rajasthan • Kashmir • Himachal • Goa",
  },
  {
    title: "International Tour Packages",
    description:
      "Discover exciting international destinations with thoughtfully planned holiday experiences.",
    image:
      "https://images.unsplash.com/photo-1530789253388-582c481c54b0?w=900",
    href: "/tour-packages/international-tours",
    places: "Thailand • Dubai • Singapore • Bali",
  },
];

const whatsapp = "https://wa.me/919363299103";

export default function TourPackagesPage() {
  return (
    <main className="min-h-screen bg-[#f3f6fa] text-slate-800">
      <header className="bg-gradient-to-r from-[#073b75] to-[#0879bd] text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="text-xl font-bold tracking-wide">
            DISCOVERY ODYSSEY
          </Link>
          <nav className="flex flex-wrap items-center gap-5 text-sm font-medium">
            <Link href="/">Home</Link>
            <Link href="/#destinations">Destinations</Link>
            <Link href="/tour-packages" className="text-sky-200">
              Tour Packages
            </Link>
            <Link href="/car-rental">Car Rental</Link>
            <Link href="/#about">About Us</Link>
            <Link href="/#contact">Contact</Link>
          </nav>
        </div>
      </header>

      <section className="bg-gradient-to-r from-[#073b75] to-[#0879bd] px-6 py-16 text-center text-white">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-sky-200">
          Discover • Explore • Experience
        </p>
        <h1 className="text-4xl font-bold md:text-5xl">
          Explore Our Tour Packages
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-blue-100">
          Discover beautiful destinations with Discovery Odyssey Travel
          Group. Explore our holiday experiences and let us plan your
          next memorable journey.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-10 text-center">
          <p className="font-semibold uppercase tracking-widest text-sky-700">
            Find Your Next Holiday
          </p>
          <h2 className="mt-3 text-3xl font-bold text-[#073b75]">
            Our Travel Collections
          </h2>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {packages.map((item) => (
            <article
              key={item.title}
              className="group overflow-hidden rounded-2xl bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="h-56 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                />
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-[#073b75]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {item.description}
                </p>
                <p className="mt-4 text-xs font-semibold leading-6 text-sky-700">
                  {item.places}
                </p>

                <Link
                  href={item.href}
                  className="mt-6 inline-flex rounded-lg bg-[#0879bd] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#073b75]"
                >
                  Explore Packages →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-white px-6 py-14 text-center">
        <h2 className="text-3xl font-bold text-[#073b75]">
          Let's Plan Your Next Journey
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-slate-600">
          Tell us your destination and travel plans. Our team will help
          you create a memorable holiday.
        </p>
        <a
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-7 inline-block rounded-lg bg-[#0879bd] px-7 py-3 font-semibold text-white hover:bg-[#073b75]"
        >
          Enquire on WhatsApp
        </a>
      </section>

      <footer className="bg-[#073b75] px-6 py-7 text-center text-sm text-blue-100">
        © {new Date().getFullYear()} Discovery Odyssey Travel Group.
        All Rights Reserved.
      </footer>
    </main>
  );
}
