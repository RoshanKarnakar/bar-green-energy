"use client";

import Link from "next/link";
import { SymbolIcon } from "@/components/ui/symbol-icon";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function SiteNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const isActivePath = (href: string) =>
    href === "/products"
      ? pathname === href || pathname.startsWith(`${href}/`)
      : pathname === href;
  const mobileLinkClass = (href: string) =>
    `min-h-[44px] px-4 py-2.5 rounded-md ${isActivePath(href) ? "bg-accent-tint text-on-accent-container" : "text-light-on-surface-variant hover:bg-light-surface-low"} font-label text-label-lg flex items-center`;

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header className="fixed top-0 left-0 w-full z-40 bg-transparent border-0 px-5 pt-5">
        <div className="max-w-[1500px] mx-auto h-[58px] rounded-[12px] bg-white backdrop-blur-xl border border-light-outline-variant shadow-[0_8px_30px_rgba(0,0,0,0.08)]">

          <div className="h-full px-8 flex items-center">

            {/* LOGO */}
            <Link
              href="/"
              className="flex items-center flex-shrink-0 -ml-2 lg:ml-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bar-black rounded-md p-1"
            >
              <Image
                src="/images/brand/bar-navbar-logo.png"
                alt="BAR Electric Vehicles"
                width={842}
                height={282}
                priority
                className="h-8 w-[86px] sm:h-12 sm:w-[172px] lg:h-12 lg:w-[172px] object-contain"
              />
            </Link>

            {/* NAVIGATION */}
            <nav
              aria-label="Primary"
              className="hidden lg:flex items-center justify-center gap-8 flex-1 ml-10"
            >
              <Link
                href="/"
                className="font-label text-label-lg text-light-on-surface-variant hover:text-light-on-surface py-2 px-1 transition-colors duration-state-change"
              >
                Home
              </Link>

              <Link
                href="/products"
                className={`font-label text-label-lg py-2 px-1 transition-colors duration-state-change ${isActivePath("/products")
                  ? "text-light-on-surface border-b-2 border-black"
                  : "text-light-on-surface-variant hover:text-light-on-surface"
                  }`}
              >
                Products
              </Link>

              <Link
                href="/about"
                className={`font-label text-label-lg py-2 px-1 transition-colors duration-state-change ${pathname === "/about"
                  ? "text-light-on-surface border-b-2 border-black"
                  : "text-light-on-surface-variant hover:text-light-on-surface"
                  }`}
              >
                About Us
              </Link>

              <Link
                href="/technology"
                className={`font-label text-label-lg py-2 px-1 transition-colors duration-state-change ${pathname === "/technology"
                  ? "text-light-on-surface border-b-2 border-black"
                  : "text-light-on-surface-variant hover:text-light-on-surface"
                  }`}
              >
                Technology
              </Link>

              <Link
                href="/sustainability"
                className={`font-label text-label-lg py-2 px-1 transition-colors duration-state-change ${pathname === "/sustainability"
                  ? "text-light-on-surface border-b-2 border-black"
                  : "text-light-on-surface-variant hover:text-light-on-surface"
                  }`}
              >
                Sustainability
              </Link>

              <Link
                href="/contact"
                className={`font-label text-label-lg py-2 px-1 transition-colors duration-state-change ${pathname === "/contact"
                  ? "text-light-on-surface border-b-2 border-black"
                  : "text-light-on-surface-variant hover:text-light-on-surface"
                  }`}
              >
                Contact
              </Link>
            </nav>

            {/* RIGHT SIDE CTA */}
            <div className="flex items-center gap-3 ml-auto">

              <Link
                href="/book-test-ride"
                className="hidden sm:inline-flex items-center justify-center gap-2 min-h-10 px-4 py-2 rounded-full bg-bar-green text-on-bar-green font-label text-label-lg transition-colors duration-state-change hover:bg-accent-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bar-black focus-visible:ring-offset-2"
              >
                <span>Book a Test Ride</span>
              </Link>

              {/* MOBILE MENU BUTTON */}
              <button
                type="button"
                id="mobile-menu-btn"
                aria-label={
                  menuOpen ? "Close navigation menu" : "Open navigation menu"
                }
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                onClick={() => setMenuOpen((open) => !open)}
                className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bar-black"
              >
                <SymbolIcon name="menu" className="text-[22px]" />
              </button>

            </div>
          </div>

          {/* MOBILE MENU */}
          <div
            id="mobile-menu"
            className={`${menuOpen ? "block" : "hidden"
              } lg:hidden mt-3 rounded-[20px] border border-black/5 bg-white/95 backdrop-blur-xl px-4 py-4 shadow-lg`}
          >
            <nav aria-label="Mobile" className="flex flex-col gap-2">

              <Link
                href="/"
                className={mobileLinkClass("/")}
              >
                Home
              </Link>

              <Link
                href="/products"
                className={mobileLinkClass("/products")}
              >
                Products
              </Link>

              <Link
                href="/about"
                className={mobileLinkClass("/about")}
              >
                About Us
              </Link>

              <Link
                href="/technology"
                className={mobileLinkClass("/technology")}
              >
                Technology
              </Link>

              <Link
                href="/sustainability"
                className={mobileLinkClass("/sustainability")}
              >
                Sustainability
              </Link>

              <Link
                href="/contact"
                className={mobileLinkClass("/contact")}
              >
                Contact
              </Link>

              <Link
                href="/book-test-ride"
                className="mt-2 min-h-[44px] px-5 py-3 rounded-full bg-bar-green text-on-bar-green font-label text-label-lg flex items-center justify-center"
              >
                Book a Test Ride
              </Link>

            </nav>
          </div>

        </div>
      </header>
  );
}