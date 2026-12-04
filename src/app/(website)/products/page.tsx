"use client";
import Link from "next/link";
import { SymbolIcon } from "@/components/ui/symbol-icon";
import { ProductCards } from "@/components/public/public-data";

import Image from "next/image";

export default function ProductsPage() {
  return (

    <div className="min-h-screen flex flex-col" data-stitch-vh="min-h-screen===min-h-screen">


      

      <main className="flex-1">

        <section className="bg-light-surface-low border-b border-light-outline-variant py-12 lg:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="font-display text-display-md-mobile lg:text-display-md text-light-on-surface">Electric Scooter Catalogue</h1>
              <p className="font-body text-body-lg text-light-on-surface-variant mt-2 max-w-2xl">
                Explore the published BAR electric scooter range and compare confirmed specifications for each model.
              </p>
            </div>


          </div>
        </section>





        <section className="py-12 lg:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">


            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch"><ProductCards /></div>











          </div>
        </section>
      </main>
    </div>





  );
}
