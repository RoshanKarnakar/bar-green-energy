"use client";
import Link from "next/link";
import { SymbolIcon } from "@/components/ui/symbol-icon";
import { usePublicProducts } from "@/components/public/public-data";
import { BatteryCharging, Bike, BookOpen, MapPin } from "lucide-react";

import Image from "next/image";
import { useEffect, useRef, useState, type TouchEvent } from "react";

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
  const touchStartX = useRef<number | null>(null);
  const handleSliderTouchStart = (event: TouchEvent<HTMLElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };
  const handleSliderTouchEnd = (event: TouchEvent<HTMLElement>) => {
    const startX = touchStartX.current;
    const endX = event.changedTouches[0]?.clientX;
    touchStartX.current = null;
    if (startX === null || endX === undefined || Math.abs(startX - endX) < 50) return;
    setCurrentSlide((current) => (current + (startX > endX ? 1 : -1) + slides.length) % slides.length);
  };
  const { products: showcaseProducts } = usePublicProducts();
  const showcaseHero = showcaseProducts.find((product) => /stella/i.test(product.name)) ?? showcaseProducts[0];
  const showcaseCards = showcaseProducts.filter((product) => product.id !== showcaseHero?.id).slice(0, 3);
  const showcaseBottomCard = showcaseCards[2];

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

        <section className="relative w-full h-screen min-h-[650px] overflow-hidden touch-pan-y" onTouchStart={handleSliderTouchStart} onTouchEnd={handleSliderTouchEnd} onTouchCancel={() => { touchStartX.current = null; }}>

          {/* HORIZONTAL SLIDE TRACK */}
          <div
            className="absolute inset-0 flex transition-transform duration-1000 ease-in-out motion-reduce:transition-none"
            style={{
              width: `${slides.length * 100}%`,
              transform: `translateX(-${(currentSlide * 100) / slides.length}%)`,
            }}
          >
          {slides.map((slide, index) => (
            <div key={slide.image} className="relative h-full shrink-0" style={{ width: `${100 / slides.length}%` }}>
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
                        className="bg-bar-green text-on-bar-green hover:bg-accent-container px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300"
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
          </div>
          {/* DOTS */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex gap-3">

            {slides.map((_, index) => (
              <button
                key={index}
                type="button"
                aria-label={`Show slide ${index + 1}`}
                aria-current={index === currentSlide ? "true" : undefined}
                onClick={() => setCurrentSlide(index)}
                className={`h-3 rounded-full transition-all duration-300 ${index === currentSlide
                  ? "w-8 bg-white"
                  : "w-3 bg-white/50"
                  }`}
              />
            ))}

          </div>

        </section>

        <section className="bg-[#f6f6f4] pt-20 pb-14 sm:pt-24 sm:pb-16 lg:pt-28 lg:pb-20">
          <div className="mx-auto max-w-[964px] px-4 sm:px-6 lg:px-8">
            <h2 className="mb-12 text-center font-headline font-medium text-[27px] leading-tight text-light-on-surface sm:mb-14 lg:mb-16 lg:text-[41px]">The BAR Electric Family</h2>

            <article className="relative min-h-[390px] overflow-hidden rounded-[24px] bg-[#202421] sm:min-h-[434px] lg:min-h-[506px]">
              <Image
                src={showcaseHero && /stella/i.test(showcaseHero.name) ? "/images/home cards/renn shop.png" : showcaseHero?.image_url || "/images/slider/group-ride.jpg"}
                alt={showcaseHero ? `${showcaseHero.name} electric scooter` : "BAR electric scooters on a group ride"}
                fill
                unoptimized
                sizes="(max-width: 768px) 100vw, 1400px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/25 to-black/10" />
              <div className="absolute inset-0 flex flex-col justify-between p-7 text-white sm:p-10 lg:p-16">
                <div className="max-w-xl">
                  <h3 className="font-headline text-3xl font-semibold sm:text-4xl lg:text-5xl">{showcaseHero?.name ?? "Electric rides for every journey"}</h3>
                </div>
                <div className="max-w-xl">
                  {showcaseHero?.price_display === "show" && showcaseHero.price_amount != null ? (
                    <p className="mb-5 text-lg font-medium sm:text-xl">Starting at ₹{Number(showcaseHero.price_amount).toLocaleString("en-IN")}</p>
                  ) : (
                    <p className="mb-5 text-base font-medium sm:text-lg">Explore the BAR range and find your ride.</p>
                  )}
                  <div className="flex flex-wrap gap-3">
                    <Link href={`/book-test-ride${showcaseHero ? `?model=${encodeURIComponent(showcaseHero.name)}` : ""}`} className="inline-flex min-h-12 items-center justify-center rounded-full bg-white px-7 py-3 font-semibold text-[#171717] transition hover:bg-white/85">Book a test ride</Link>
                    <Link href={showcaseHero ? `/products/${showcaseHero.slug}` : "/products"} className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#171717] px-7 py-3 font-semibold text-white transition hover:bg-black">Explore {showcaseHero?.name ?? "scooters"}</Link>
                  </div>
                </div>
              </div>
            </article>

            {showcaseCards.length > 0 && <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              {showcaseCards.slice(0, 2).map((product, index) => (
                <article key={product.id} className="relative min-h-[365px] overflow-hidden rounded-[24px] bg-[#262927] sm:min-h-[429px] lg:min-h-[493px]">
                  <Image src={index === 0 ? "/images/home cards/student.png" : "/images/home cards/school.png"} alt={`${product.name} electric scooter`} fill unoptimized sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/5 to-black/75" />
                  <div className="absolute inset-0 flex flex-col items-center justify-between p-6 text-center text-white sm:p-8 lg:p-10">
                    <div className="max-w-lg">
                      <h3 className="font-headline text-3xl font-semibold sm:text-4xl">{product.name}</h3>
                      <p className="mt-2 inline-flex max-w-full rounded-full bg-white/80 px-4 py-2 text-sm text-[#171717] backdrop-blur-sm">{product.model_code}</p>
                    </div>
                    <div>
                      {product.price_display === "show" && product.price_amount != null ? <p className="mb-5 text-lg font-medium">Starting at ₹{Number(product.price_amount).toLocaleString("en-IN")}</p> : product.price_display === "enquire" ? <p className="mb-5 text-lg font-medium">Contact us for pricing</p> : null}
                      <div className="flex flex-wrap justify-center gap-3">
                        <Link href={`/book-test-ride?model=${encodeURIComponent(product.name)}`} className="inline-flex min-h-12 items-center justify-center rounded-full bg-white px-7 py-3 font-semibold text-[#171717] transition hover:bg-white/85">Test ride</Link>
                        <Link href={`/products/${product.slug}`} className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#171717] px-7 py-3 font-semibold text-white transition hover:bg-black">Explore {product.name}</Link>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>}

            {showcaseBottomCard && <article className="relative mt-6 min-h-[390px] overflow-hidden rounded-[24px] bg-[#202421] sm:min-h-[434px] lg:min-h-[506px]">
              <Image src="/images/home cards/highway.png" alt={`${showcaseBottomCard.name} electric scooter on the highway`} fill unoptimized sizes="(max-width: 768px) 100vw, 1071px" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />
              <div className="absolute inset-0 flex flex-col justify-between p-7 text-white sm:p-10 lg:p-14">
                <div className="max-w-xl">
                  <h3 className="font-headline text-3xl font-semibold sm:text-4xl lg:text-5xl">{showcaseBottomCard.name}</h3>
                  <p className="mt-3 inline-flex rounded-full bg-white/80 px-4 py-2 text-sm text-[#171717] backdrop-blur-sm">{showcaseBottomCard.model_code}</p>
                </div>
                <div>
                  {showcaseBottomCard.price_display === "show" && showcaseBottomCard.price_amount != null && <p className="mb-5 text-lg font-medium sm:text-xl">Starting at ₹{Number(showcaseBottomCard.price_amount).toLocaleString("en-IN")}</p>}
                  <div className="flex flex-wrap gap-3">
                    <Link href={`/book-test-ride?model=${encodeURIComponent(showcaseBottomCard.name)}`} className="inline-flex min-h-12 items-center justify-center rounded-full bg-white px-7 py-3 font-semibold text-[#171717] transition hover:bg-white/85">Test ride</Link>
                    <Link href={`/products/${showcaseBottomCard.slug}`} className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#171717] px-7 py-3 font-semibold text-white transition hover:bg-black">Explore {showcaseBottomCard.name}</Link>
                  </div>
                </div>
              </div>
            </article>}
          </div>
        </section>

        <section className="bg-[#f6f6f4] py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="mb-14 text-center font-headline font-medium text-[27px] leading-tight text-light-on-surface sm:mb-16 lg:text-[41px]">Keep exploring</h2>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {[
                { title: "Explore our scooter range", description: "Find a BAR electric scooter that fits your everyday rides.", link: "/products", action: "View scooters", Icon: Bike },
                { title: "Plan your test ride", description: "Choose a model and experience BAR electric mobility for yourself.", link: "/book-test-ride", action: "Book a test ride", Icon: BookOpen },
                { title: "Find a BAR showroom", description: "Talk with our team about models, availability, and local support.", link: "/contact", action: "Get in touch", Icon: MapPin },
                { title: "Discover our technology", description: "Learn about the battery, charging, and engineering behind our scooters.", link: "/technology", action: "Explore technology", Icon: BatteryCharging },
              ].map(({ title, description, link, action, Icon }) => (
                <article key={title} className="group flex min-h-[340px] flex-col rounded-[24px] bg-white p-7 transition duration-500 hover:-translate-y-1 hover:shadow-xl focus-within:-translate-y-1 focus-within:shadow-xl sm:min-h-[376px] sm:p-9">
                  <Icon aria-hidden="true" className="h-7 w-7 shrink-0 text-light-on-surface" strokeWidth={1.7} />
                  <div className="mt-auto transform-gpu transition-transform duration-500 ease-out group-hover:-translate-y-8 group-focus-within:-translate-y-8 [@media(hover:none)]:-translate-y-8">
                    <h3 className="max-w-[15rem] font-headline text-xl font-medium leading-snug text-light-on-surface sm:text-2xl">{title}</h3>
                    <p className="mt-4 text-base leading-relaxed text-light-on-surface-variant">{description}</p>
                    <Link href={link} className="mt-4 inline-flex max-h-0 -translate-y-2 items-center gap-2 overflow-hidden text-base font-medium text-light-on-surface opacity-0 underline decoration-light-on-surface/40 underline-offset-4 transition-all duration-300 group-hover:max-h-12 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:max-h-12 group-focus-within:translate-y-0 group-focus-within:opacity-100 [@media(hover:none)]:max-h-12 [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-100">
                      {action}<SymbolIcon name="arrow_forward" className="text-[18px]" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#f6f6f4] py-16 sm:py-20 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <h2 className="font-headline font-medium text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">Why BAR Electric Vehicles</h2>
              <p className="font-body text-body-md text-light-on-surface-variant mt-3">
                Designed around practical ownership, transparent specifications, and dependable service support.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {[
                { title: "Convenient Charging", description: "Plug into standard domestic sockets or swap modules at home without specialized hardware.", link: "/technology", action: "Battery & charging", icon: "battery_charging_full" as const },
                { title: "Low Maintenance", description: "Fewer moving drivetrain parts mean quieter rides and predictable service intervals.", link: "/technology", action: "Explore technology", icon: "build_circle" as const },
                { title: "Safety First", description: "Balanced weight distribution, responsive braking, and high-visibility LED lighting.", link: "/contact", action: "Contact our team", icon: "verified_user" as const },
                { title: "Zero Tailpipe Emissions", description: "Cleaner daily commutes that reduce local noise and urban air pollution.", link: "/sustainability", action: "Our sustainability approach", icon: "eco" as const },
              ].map(({ title, description, link, action, icon }) => (
                <article key={title} className="group flex min-h-[340px] flex-col rounded-[24px] bg-white p-7 transition duration-500 hover:-translate-y-1 hover:shadow-xl focus-within:-translate-y-1 focus-within:shadow-xl sm:min-h-[376px] sm:p-9">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center text-light-on-surface"><SymbolIcon name={icon} className="text-[24px]" /></span>
                  <div className="mt-auto transform-gpu transition-transform duration-500 ease-out group-hover:-translate-y-8 group-focus-within:-translate-y-8 [@media(hover:none)]:-translate-y-8">
                    <h3 className="max-w-[15rem] font-headline text-xl font-medium leading-snug text-light-on-surface sm:text-2xl">{title}</h3>
                    <p className="mt-4 text-base leading-relaxed text-light-on-surface-variant">{description}</p>
                    <Link href={link} className="mt-4 inline-flex max-h-0 -translate-y-2 items-center gap-2 overflow-hidden text-base font-medium text-light-on-surface opacity-0 underline decoration-light-on-surface/40 underline-offset-4 transition-all duration-300 group-hover:max-h-12 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:max-h-12 group-focus-within:translate-y-0 group-focus-within:opacity-100 [@media(hover:none)]:max-h-12 [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-100">
                      {action}<SymbolIcon name="arrow_forward" className="text-[18px]" />
                    </Link>
                  </div>
                </article>
              ))}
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
    </div>

  );
}
