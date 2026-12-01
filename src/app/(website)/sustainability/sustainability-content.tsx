"use client";
import Link from "next/link";
import { SymbolIcon } from "@/components/ui/symbol-icon";

import Image from "next/image";
import { PublicContactDetails, FooterProductLinks } from "@/components/public/public-data";


export default function SustainabilityPageContent() {

  // Keep the rest of your component here, including return (...)

  return (

    <div className="min-h-screen flex flex-col" data-stitch-vh="min-h-screen===min-h-screen">
      

      <main className="flex-1">
        <section className="bg-light-surface-low border-b border-light-outline-variant py-14 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-accent-tint border border-accent-container font-label text-label-sm text-on-accent-container">Sustainability Goals</span>
            <h1 className="font-display text-display-md-mobile lg:text-display-md text-light-on-surface mt-4 text-balance">Build for Brighter Tomorrow</h1>
            <p className="font-body text-body-lg text-light-on-surface-variant mt-4">
              Electric mobility can help reduce tailpipe emissions where vehicles are used. We are committed to sharing verified sustainability information as it becomes available.
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-xl bg-dark-surface text-dark-on-surface p-8 flex flex-col gap-2">
              <span className="font-mono text-display-md text-bar-green tabular-nums">Electric</span>
              <h2 className="font-title text-title-lg text-dark-on-surface">Tailpipe CO2 Avoided</h2>
              <p className="font-body text-body-sm text-dark-on-surface-variant">No tailpipe emissions during use</p>
            </div>
            <div className="rounded-xl bg-dark-surface text-dark-on-surface p-8 flex flex-col gap-2">
              <span className="font-mono text-display-md text-bar-green tabular-nums">Lifecycle</span>
              <h2 className="font-title text-title-lg text-dark-on-surface">Recyclable Components</h2>
              <p className="font-body text-body-sm text-dark-on-surface-variant">Responsible material use matters at every stage</p>
            </div>
            <div className="rounded-xl bg-dark-surface text-dark-on-surface p-8 flex flex-col gap-2">
              <span className="font-mono text-display-md text-bar-green tabular-nums">Progress</span>
              <h2 className="font-title text-title-lg text-dark-on-surface">Battery Lifecycle Program</h2>
              <p className="font-body text-body-sm text-dark-on-surface-variant">We will share verified program details as they are established</p>
            </div>
          </div>
        </section>

        <section className="pb-16 lg:pb-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="rounded-xl bg-light-surface-low border border-light-outline-variant p-8 flex flex-col gap-3">
              <h3 className="font-headline text-headline-md text-light-on-surface">Responsible Battery Lifecycle</h3>
              <p className="font-body text-body-md text-light-on-surface-variant">Battery collection and recycling should be handled through appropriate authorized channels. Contact us for current guidance for your vehicle.</p>
            </div>
            <div className="rounded-xl bg-light-surface-low border border-light-outline-variant p-8 flex flex-col gap-3">
              <h3 className="font-headline text-headline-md text-light-on-surface">Cleaner Urban Manufacturing</h3>
              <p className="font-body text-body-md text-light-on-surface-variant">We are working to build a responsible approach to materials, manufacturing, and product lifecycle management.</p>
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
            <p className="font-body text-body-sm text-dark-on-surface-variant">Discover the BAR range, find a showroom, or request a test ride.</p>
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
