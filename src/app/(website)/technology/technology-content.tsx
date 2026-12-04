"use client";
import Link from "next/link";
import { SymbolIcon } from "@/components/ui/symbol-icon";

import Image from "next/image";


export default function TechnologyPageContent() {

  return (

    <div className="min-h-screen flex flex-col" data-stitch-vh="min-h-screen===min-h-screen">
      

      <main className="flex-1">
        <section className="bg-dark-surface text-dark-on-surface py-14 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 flex flex-col gap-5">
              <span className="inline-flex items-center self-start px-3 py-1 rounded-full bg-dark-surface-high border border-dark-outline-variant font-label text-label-sm text-bar-green">EV Engineering</span>
              <h1 className="font-display text-display-md-mobile lg:text-display-md text-dark-on-surface text-balance">Engineered for dependable daily range</h1>
              <p className="font-body text-body-lg text-dark-on-surface-variant max-w-prose">
                Learn how battery, motor, charging, safety, and rider features shape each BAR electric scooter. Model-specific specifications are listed with the published product.
              </p>
            </div>
            <div className="lg:col-span-6">
              <Image
                src="/images/banners/Tech%20page.png"
                alt="Electric scooter battery pack"
                width={1000}
                height={700}
                loading="eager"
                className="w-full h-[300px] lg:h-[360px] rounded-xl border border-dark-outline-variant object-cover"
              />
            </div>
          </div>
        </section>

        <section className="py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <article className="rounded-xl bg-light-surface-low border border-light-outline-variant p-6 flex flex-col gap-3">
              <SymbolIcon name="battery_full" className="text-[28px] text-success" />
              <h2 className="font-headline text-title-lg text-light-on-surface">Battery Architecture</h2>
              <p className="font-body text-body-md text-light-on-surface-variant">Battery capacity and protection details depend on the model. See each published product listing for confirmed specifications.</p>
            </article>

            <article className="rounded-xl bg-light-surface-low border border-light-outline-variant p-6 flex flex-col gap-3">
              <SymbolIcon name="speed" className="text-[28px] text-success" />
              <h2 className="font-headline text-title-lg text-light-on-surface">Electric Motor</h2>
              <p className="font-body text-body-md text-light-on-surface-variant">Motor output and performance specifications are shown on each published model when confirmed.</p>
            </article>

            <article className="rounded-xl bg-light-surface-low border border-light-outline-variant p-6 flex flex-col gap-3">
              <SymbolIcon name="ev_station" className="text-[28px] text-success" />
              <h2 className="font-headline text-title-lg text-light-on-surface">Home &amp; Fast Charging</h2>
              <p className="font-body text-body-md text-light-on-surface-variant">Charging requirements and estimated times vary by vehicle and charger. Contact our team for model-specific guidance.</p>
            </article>

            <article className="rounded-xl bg-light-surface-low border border-light-outline-variant p-6 flex flex-col gap-3">
              <SymbolIcon name="shield" className="text-[28px] text-success" />
              <h2 className="font-headline text-title-lg text-light-on-surface">Rider Safety Systems</h2>
              <p className="font-body text-body-md text-light-on-surface-variant">Safety equipment and chassis details vary by model. Refer to the confirmed product specifications before purchase.</p>
            </article>

            <article className="rounded-xl bg-light-surface-low border border-light-outline-variant p-6 flex flex-col gap-3 md:col-span-2">
              <SymbolIcon name="smartphone" className="text-[28px] text-success" />
              <h2 className="font-headline text-title-lg text-light-on-surface">Connected Features</h2>
              <p className="font-body text-body-md text-light-on-surface-variant">Connected and display features vary by model. Ask our team which features are available on the scooter you are considering.</p>
            </article>
          </div>
        </section>
      </main>
    </div>




  );
}
