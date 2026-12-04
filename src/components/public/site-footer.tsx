"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Megaphone } from "lucide-react";
import { FooterProductLinks, usePublicSettings } from "@/components/public/public-data";

const footerLinkClass = "text-[15px] leading-6 text-white transition-colors hover:text-bar-green focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bar-green";
const footerHeadingClass = "mb-3 text-[15px] text-white/50";

type SocialNetwork = "Instagram" | "LinkedIn" | "YouTube";

function SocialIcon({ network }: { network: SocialNetwork }) {
  if (network === "Instagram") {
    return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className="h-[19px] w-[19px]"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none" /></svg>;
  }
  if (network === "LinkedIn") {
    return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-[19px] w-[19px]"><path d="M5.2 3.5a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4ZM3.4 9.3h3.7v11.2H3.4zM9.2 9.3h3.6v1.5h.1a4 4 0 0 1 3.6-1.9c3.8 0 4.5 2.5 4.5 5.7v5.9h-3.7v-5.2c0-1.2 0-2.8-1.8-2.8s-2.1 1.3-2.1 2.7v5.3H9.7V9.3z" /></svg>;
  }
  return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-[19px] w-[19px]"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4L15.8 12z" /></svg>;
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <li><Link href={href} className={footerLinkClass}>{children}</Link></li>;
}

export default function SiteFooter() {
  const settings = usePublicSettings();
  const socialLinks = [
    settings.instagram_url ? { href: settings.instagram_url, label: "Instagram" as const } : null,
    settings.linkedin_url ? { href: settings.linkedin_url, label: "LinkedIn" as const } : null,
    settings.youtube_url ? { href: settings.youtube_url, label: "YouTube" as const } : null,
  ].filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <footer className="bg-[#f6f6f4] px-5 py-3">
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-1 flex flex-col gap-3 rounded-lg bg-[#e9f4d6] px-5 py-4 text-sm text-[#171717] sm:flex-row sm:items-center sm:px-8 lg:px-[8%]">
          <div className="flex shrink-0 items-center gap-3 font-medium"><Megaphone size={18} aria-hidden="true" /><span>BAR Green Energy</span></div>
          <p className="flex-1 sm:px-8">Need help choosing a scooter? Our team can help with models, product details, and test rides.</p>
          <Link href="/contact" className="inline-flex shrink-0 items-center gap-2 font-medium underline underline-offset-4 hover:text-[#527f00]">
            Contact the BAR team <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>

        <div className="rounded-md bg-[#171717] text-white">
          <div className="pb-12 pt-28 sm:pb-12 sm:pt-28 lg:pb-14 lg:pt-28" style={{ width: "calc(100% - 48px)", maxWidth: 1580, marginInline: "auto", paddingLeft: 16, paddingRight: 16 }}>
            <Link href="/" className="inline-flex text-xs text-white/90 hover:text-bar-green">Home</Link>
            <div className="mt-5 border-t border-white/15" />

            <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-9 pt-6 sm:grid-cols-3 lg:grid-cols-5 lg:gap-x-10">
              <div>
                <h2 className={footerHeadingClass}>Electric Scooters</h2>
                <ul className="space-y-2"><FooterProductLinks /><FooterLink href="/products">View all scooters</FooterLink></ul>
              </div>
              <div>
                <h2 className={footerHeadingClass}>Test Rides</h2>
                <ul className="space-y-2">
                  <FooterLink href="/book-test-ride">Book a test ride</FooterLink>
                  <FooterLink href="/products">Choose a scooter</FooterLink>
                  <FooterLink href="/contact">Ask our team</FooterLink>
                </ul>
              </div>
              <div>
                <h2 className={footerHeadingClass}>Technology</h2>
                <ul className="space-y-2">
                  <FooterLink href="/technology">Battery and charging</FooterLink>
                  <FooterLink href="/technology">Scooter technology</FooterLink>
                  <FooterLink href="/sustainability">Sustainability</FooterLink>
                </ul>
              </div>
              <div>
                <h2 className={footerHeadingClass}>About BAR</h2>
                <ul className="space-y-2">
                  <FooterLink href="/about">Our story</FooterLink>
                  <FooterLink href="/about">Our mission</FooterLink>
                  <FooterLink href="/contact">Get in touch</FooterLink>
                </ul>
              </div>
              <div>
                <h2 className={footerHeadingClass}>Support</h2>
                <ul className="space-y-2">
                  <FooterLink href="/contact">Contact us</FooterLink>
                  <FooterLink href="/book-test-ride">Test ride help</FooterLink>
                </ul>
              </div>
            </nav>

            <div className="mt-12 space-y-8">
              <div>
                <h2 className="mb-2 text-[15px] font-medium">Explore BAR electric scooters</h2>
                <p className="flex flex-wrap gap-x-2 gap-y-1 text-sm leading-6 text-white/50">
                  <Link href="/products" className="hover:text-white">Browse the scooter range</Link><span aria-hidden="true">|</span>
                  <Link href="/technology" className="hover:text-white">Battery and charging</Link><span aria-hidden="true">|</span>
                  <Link href="/sustainability" className="hover:text-white">Electric mobility</Link><span aria-hidden="true">|</span>
                  <Link href="/book-test-ride" className="text-white hover:text-bar-green">Book a test ride</Link>
                </p>
              </div>
              <div>
                <h2 className="mb-2 text-[15px] font-medium">Plan your ride</h2>
                <p className="text-sm leading-6 text-white/50">Compare available BAR models, check the published specifications, and contact our team about test rides and availability.</p>
              </div>
            </div>

            <div className="mt-14 flex flex-col gap-6 border-b border-white/15 pb-7 md:flex-row md:items-center md:justify-between">
              <Link href="/" aria-label="BAR Electric Vehicles home" className="inline-flex w-fit rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bar-green">
                <Image src="/images/brand/bar-logo-dark.png" alt="BAR Electric Vehicles" width={842} height={282} unoptimized className="h-8 w-[112px] object-contain object-left" />
              </Link>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-white/50">
                <Link href="/about" className="hover:text-white">About BAR</Link>
                <Link href="/contact" className="hover:text-white">Contact</Link>
                <span aria-label="India" title="India" className="text-base">🇮🇳</span>
              </div>
            </div>

            <div className="grid min-w-0 gap-7 pt-7 text-xs leading-5 text-white/50 md:grid-cols-[1fr_1fr_1.4fr]">
              <div>
                <h2 className="mb-1 font-medium text-white">Registered office</h2>
                <p>{settings.office_address || "BAR Green Energy Pvt. Ltd."}</p>
              </div>
              <div>
                <h2 className="mb-1 font-medium text-white">Contact BAR</h2>
                {settings.contact_phone && <p>Phone: <a className="hover:text-white" href={`tel:${settings.contact_phone.replace(/[^+\d]/g, "")}`}>{settings.contact_phone}</a></p>}
                {settings.public_email && <p>Email: <a className="hover:text-white" href={`mailto:${settings.public_email}`}>{settings.public_email}</a></p>}
                {!settings.contact_phone && !settings.public_email && <Link href="/contact" className="hover:text-white">Send us a message</Link>}
                {settings.business_hours && <p>{settings.business_hours}</p>}
              </div>
              <div className="min-w-0 break-words md:text-right">
                {socialLinks.length > 0 && <div className="mb-3 flex gap-3 md:justify-end">{socialLinks.map(({ href, label }) => <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="rounded-sm text-white/60 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bar-green"><SocialIcon network={label} /></a>)}</div>}
                <p>Product details and availability may change. Contact BAR to confirm current information.</p>
                <p className="mt-1">© 2026 BAR Green Energy Pvt. Ltd. All rights reserved.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
