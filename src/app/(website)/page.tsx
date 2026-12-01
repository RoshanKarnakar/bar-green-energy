"use client";
import Link from "next/link";
import { SymbolIcon } from "@/components/ui/symbol-icon";
import { ProductCards, PublicContactDetails, FooterProductLinks } from "@/components/public/public-data";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function HomePage() {

  // SLIDER DATA
  const slides = [
    {
      image: "/images/slider/red-stella.jpg",
      title: "Drive a Brighter Tomorrow",
      description:
        "Practical, confident electric scooters built for today's commute and a cleaner tomorrow.",
    },
    {
      image: "/images/slider/blue-e24.jpg",
      title: "Move Smart. Move Electric.",
      description:
        "Designed for young riders who want style, comfort and electric performance.",
    },
    {
      image: "/images/slider/group-ride.jpg",
      title: "Ride Together. Ride Electric.",
      description:
        "Experience the freedom of electric mobility with BAR.",
    },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  // AUTOMATIC SLIDER
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [slides.length]);

  return (

    <div className="-mt-[78px] min-h-screen flex flex-col" data-stitch-vh="min-h-screen===min-h-screen">

      

      <main className="flex-1">

        <section className="relative w-full h-screen min-h-[650px] overflow-hidden">

          {/* SLIDES */}
          {slides.map((slide, index) => (
            <div
              key={slide.image}
              className={`absolute inset-0 transition-opacity duration-1500 ${index === currentSlide
                ? "opacity-100 z-10"
                : "opacity-0 z-0"
                }`}
            >
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                priority={index === 0}
                className="object-cover"
              />

              {/* Dark premium overlay */}
              <div className="absolute inset-0 bg-black/20" />

              {/* CONTENT */}
              <div className="absolute inset-0 z-20">
                <div className="max-w-[1400px] mx-auto h-full px-8 lg:px-16 flex items-center">

                  <div className="max-w-[620px] text-white">

                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 border border-white/40 rounded-full px-5 py-2 mb-6 backdrop-blur-sm">
                      <span className="text-bar-green text-lg">●</span>
                      <span className="font-label text-lg">
                        100% Electric
                      </span>
                    </div>

                    {/* Heading */}
                    <h1 className="text-5xl lg:text-7xl font-bold leading-[1.05] mb-6">
                      {slide.title}
                    </h1>

                    {/* Description */}
                    <p className="text-lg lg:text-xl text-white/85 leading-relaxed mb-9 max-w-[580px]">
                      {slide.description}
                    </p>

                    {/* Buttons */}
                    <div className="flex flex-wrap gap-5">

                      <Link
                        href="/products"
                        className="bg-bar-green hover:bg-green-700 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300"
                      >
                        Explore Our Scooters →
                      </Link>

                      <Link
                        href="/contact"
                        className="border border-white text-white hover:bg-white hover:text-black px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300"
                      >
                        Book a Test Ride
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* LEFT ARROW */}
          <button
            type="button"
            aria-label="Previous slide"
            onClick={() =>
              setCurrentSlide(
                (currentSlide - 1 + slides.length) % slides.length
              )
            }
            className="absolute left-3 sm:left-0 lg:left-6 xl:left-10 top-1/2 -translate-y-1/2 z-30 inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/20 text-white backdrop-blur-sm transition hover:bg-black/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none">
              <path d="m15 5-7 7 7 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          {/* RIGHT ARROW */}
          <button
            type="button"
            aria-label="Next slide"
            onClick={() =>
              setCurrentSlide(
                (currentSlide + 1) % slides.length
              )
            }
            className="absolute right-3 sm:right-0 lg:right-6 xl:right-10 top-1/2 -translate-y-1/2 z-30 inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/20 text-white backdrop-blur-sm transition hover:bg-black/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none">
              <path d="m9 5 7 7-7 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          {/* DOTS */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex gap-3">

            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-3 rounded-full transition-all duration-300 ${index === currentSlide
                  ? "w-8 bg-white"
                  : "w-3 bg-white/50"
                  }`}
              />
            ))}

          </div>

        </section>

        <section className="py-16 lg:py-24 bg-light-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">Featured Electric Scooters</h2>
                <p className="font-body text-body-md text-light-on-surface-variant mt-2 max-w-prose">
                  Four distinct models tailored for city errands, spirited commutes, utility loads, and agile daily travel.
                </p>
              </div>
              <Link href="/products" className="inline-flex items-center gap-2 font-label text-label-lg text-light-on-surface hover:text-success transition-colors duration-state-change">
                <span>View full catalogue</span>
                <SymbolIcon name="arrow_forward" className="text-[20px]" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
              <ProductCards compact />
            </div>

          </div>
        </section>


        <section className="py-16 lg:py-24 bg-light-surface-low border-y border-light-outline-variant">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12">
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">Why BAR Electric Vehicles</h2>
              <p className="font-body text-body-md text-light-on-surface-variant mt-3">
                Designed around practical ownership, transparent specifications, and dependable service support.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="rounded-xl bg-light-surface border border-light-outline-variant p-6 flex flex-col gap-3">
                <span className="w-11 h-11 rounded-lg bg-accent-tint border border-accent-container flex items-center justify-center text-on-accent-container">
                  <SymbolIcon name="battery_charging_full" className="text-[22px]" />
                </span>
                <h3 className="font-title text-title-lg text-light-on-surface">Convenient Charging</h3>
                <p className="font-body text-body-md text-light-on-surface-variant">Plug into standard domestic sockets or swap modules at home without specialized hardware.</p>
              </div>

              <div className="rounded-xl bg-light-surface border border-light-outline-variant p-6 flex flex-col gap-3">
                <span className="w-11 h-11 rounded-lg bg-accent-tint border border-accent-container flex items-center justify-center text-on-accent-container">
                  <SymbolIcon name="build_circle" className="text-[22px]" />
                </span>
                <h3 className="font-title text-title-lg text-light-on-surface">Low Maintenance</h3>
                <p className="font-body text-body-md text-light-on-surface-variant">Fewer moving drivetrain parts mean quieter rides and predictable service intervals.</p>
              </div>

              <div className="rounded-xl bg-light-surface border border-light-outline-variant p-6 flex flex-col gap-3">
                <span className="w-11 h-11 rounded-lg bg-accent-tint border border-accent-container flex items-center justify-center text-on-accent-container">
                  <SymbolIcon name="verified_user" className="text-[22px]" />
                </span>
                <h3 className="font-title text-title-lg text-light-on-surface">Safety First</h3>
                <p className="font-body text-body-md text-light-on-surface-variant">Balanced weight distribution, responsive braking, and high-visibility LED lighting.</p>
              </div>

              <div className="rounded-xl bg-light-surface border border-light-outline-variant p-6 flex flex-col gap-3">
                <span className="w-11 h-11 rounded-lg bg-accent-tint border border-accent-container flex items-center justify-center text-on-accent-container">
                  <SymbolIcon name="eco" className="text-[22px]" />
                </span>
                <h3 className="font-title text-title-lg text-light-on-surface">Zero Tailpipe Emissions</h3>
                <p className="font-body text-body-md text-light-on-surface-variant">Cleaner daily commutes that reduce local noise and urban air pollution.</p>
              </div>
            </div>
          </div>
        </section>


        <section className="py-16 lg:py-24 bg-dark-surface text-dark-on-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 flex flex-col gap-5">
              <span className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-dark-surface-high border border-dark-outline-variant font-label text-label-sm text-bar-green">
                Sustainability Commitment
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-dark-on-surface text-balance">
                Build for Brighter Tomorrow.
              </h2>
              <p className="font-body text-body-lg text-dark-on-surface-variant max-w-prose">
                We are building a practical electric mobility range for everyday journeys. Explore our scooters and learn more about the choices behind cleaner travel.
              </p>
              <div>
                <Link href="/sustainability" className="inline-flex items-center gap-2 font-label text-label-lg text-bar-green hover:underline">
                  <span>Read our sustainability approach</span>
                  <SymbolIcon name="arrow_forward" className="text-[20px]" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-xl bg-dark-surface-container border border-dark-outline-variant p-6 flex flex-col gap-2">
                <span className="font-mono text-headline-lg text-bar-green tabular-nums">Electric</span>
                <span className="font-title text-title-md text-dark-on-surface">No tailpipe emissions</span>
                <span className="font-body text-body-sm text-dark-on-surface-variant">Electric travel for everyday journeys</span>
              </div>
              <div className="rounded-xl bg-dark-surface-container border border-dark-outline-variant p-6 flex flex-col gap-2">
                <span className="font-mono text-headline-lg text-bar-green tabular-nums">Designed</span>
                <span className="font-title text-title-md text-dark-on-surface">For daily commutes</span>
                <span className="font-body text-body-sm text-dark-on-surface-variant">Practical mobility, made electric</span>
              </div>
              <div className="rounded-xl bg-dark-surface-container border border-dark-outline-variant p-6 flex flex-col gap-2">
                <span className="font-mono text-headline-lg text-bar-green tabular-nums">Thoughtful</span>
                <span className="font-title text-title-md text-dark-on-surface">Ownership experience</span>
                <span className="font-body text-body-sm text-dark-on-surface-variant">Learn about our sustainability approach</span>
              </div>
              <div className="rounded-xl bg-dark-surface-container border border-dark-outline-variant p-6 flex flex-col gap-2">
                <span className="font-mono text-headline-lg text-bar-green tabular-nums">Local</span>
                <span className="font-title text-title-md text-dark-on-surface">Service support</span>
                <span className="font-body text-body-sm text-dark-on-surface-variant">Contact our team for current service information</span>
              </div>
            </div>
          </div>
        </section>


        <section className="py-16 lg:py-20 bg-light-surface">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-xl bg-light-surface-low border border-light-outline-variant p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
              <div className="max-w-xl flex flex-col gap-3">
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">Experience BAR on the road</h2>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Request a preferred date, time, and city showroom to test ride Scotty, VOLT-X, STARK, or FLINK in person.
                </p>
              </div>
              <Link href="/book-test-ride" className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3.5 rounded-full bg-bar-green text-on-bar-green font-label text-label-lg hover:bg-accent-container transition-colors duration-state-change shrink-0">
                <span>Book a Test Ride</span>
                <SymbolIcon name="arrow_forward" className="text-[20px]" />
              </Link>
            </div>
          </div>
        </section>
      </main>


      <footer className="bg-dark-surface text-dark-on-surface border-t border-dark-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 flex flex-col gap-4">
            <div className="inline-flex w-fit">
              <Image src="/images/brand/bar-logo-dark.png" alt="BAR Electric Vehicles" width={842} height={282} unoptimized className="h-20 w-[220px] object-contain" />
            </div>
            <p className="font-body text-body-md text-dark-on-surface-variant">Build for Brighter Tomorrow.</p>
            <p className="font-body text-body-sm text-dark-on-surface-variant">
              Discover the BAR range, find a showroom, or request a test ride.
            </p>
          </div>

          <div className="lg:col-span-2 flex flex-col gap-3">
            <h3 className="font-label text-label-lg text-dark-on-surface">Scooters</h3>
            <ul className="flex flex-col gap-2 font-body text-body-sm text-dark-on-surface-variant">
              <FooterProductLinks />
            </ul>
          </div>

          <div className="lg:col-span-3 flex flex-col gap-3">
            <h3 className="font-label text-label-lg text-dark-on-surface">Company</h3>
            <ul className="flex flex-col gap-2 font-body text-body-sm text-dark-on-surface-variant">
              <li><Link href="/about" className="hover:text-bar-green">About Us</Link></li>
              <li><Link href="/technology" className="hover:text-bar-green">Technology</Link></li>
              <li><Link href="/sustainability" className="hover:text-bar-green">Sustainability</Link></li>
              <li><Link href="/contact" className="hover:text-bar-green">Contact</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3 flex flex-col gap-3">
            <h3 className="font-label text-label-lg text-dark-on-surface">Get in Touch</h3>
            <ul className="flex flex-col gap-2 font-body text-body-sm text-dark-on-surface-variant">
              <li><PublicContactDetails /></li>
              <li className="pt-2"><Link href="/book-test-ride" className="inline-flex items-center gap-1.5 text-bar-green font-label text-label-lg hover:underline">Book a Test Ride <SymbolIcon name="arrow_forward" className="text-[18px]" /></Link></li>
              <li><Link href="/admin/login" className="text-dark-on-surface-variant hover:text-dark-on-surface">Staff Admin Portal</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-dark-outline-variant py-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-body text-body-sm text-dark-on-surface-variant">
            <span>© 2026 BAR Green Energy Pvt. Ltd. All rights reserved.</span>
            <span>Electric mobility for a brighter tomorrow.</span>
          </div>
        </div>
      </footer>
    </div>

  );
}
