"use client";
import Link from "next/link";
import { SymbolIcon } from "@/components/ui/symbol-icon";

import Image from "next/image";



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
    </div>




  );
}
