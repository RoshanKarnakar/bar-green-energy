"use client";
import Link from "next/link";
import { SymbolIcon } from "@/components/ui/symbol-icon";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import { PublicProductSelect, TestRideLocationField } from "@/components/public/public-data";

export default function TestRidePageContent() {
  const [status, setStatus] = useState<"idle" | "success" | "error" | "submitting">("idle");
  const [submitError, setSubmitError] = useState("");
  const [notificationNote, setNotificationNote] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    const name = String(values.get("name") ?? "").trim();
    const phone = String(values.get("phone") ?? "").trim();
    const email = String(values.get("email") ?? "").trim();
    const city = String(values.get("city") ?? "").trim();
    const preferredDate = String(values.get("preferredDate") ?? "").trim();
    const model = String(values.get("model") ?? "");
    const message = String(values.get("message") ?? "").trim();
    const consent = values.get("consent") === "on";
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!name || !phone || !validEmail || !city || !preferredDate || !consent) {
      setSubmitError("Name, phone, email, city, preferred date, and consent are required.");
      setStatus("error");
      return;
    }
    setStatus("submitting");
    setSubmitError("");
    setNotificationNote("");
    try {
      const response = await fetch("/api/submissions", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "test_ride", name, phone, email, city, model,
          preferred_at: new Date(preferredDate).toISOString(), message, consent,
          website: String(values.get("website") ?? ""),
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "We couldn’t submit your request. Please try again.");
      setNotificationNote(result.emailSent ? "An email notification has been sent to the BAR team." : "Your request was saved, but email notification is not configured yet.");
      setStatus("success");
      form.reset();
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "We couldn’t submit your request. Please try again.");
      setStatus("error");
    }
  }

  return (

    <div className="min-h-screen flex flex-col" data-stitch-vh="min-h-screen===min-h-screen">
      

      <main className="flex-1 py-12 lg:py-16 bg-light-surface-low">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl bg-light-surface border border-light-outline-variant p-6 sm:p-10">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-accent-tint border border-accent-container font-label text-label-sm text-on-accent-container">Preferred Time Request</span>
            <h1 className="font-display text-display-md-mobile lg:text-headline-lg text-light-on-surface mt-3">Book a Test Ride</h1>
            <p className="font-body text-body-md text-light-on-surface-variant mt-2">
              Request your preferred scooter model, showroom city, and date/time. Our team will confirm availability with you directly—this form submits a request rather than reserving a live calendar slot.
            </p>

            <div id="ride-success" className={`${status === "success" ? "" : "hidden"} mt-6 rounded-lg bg-success-container border border-success p-4 text-on-success-container flex items-start gap-3`} role="status">
              <SymbolIcon name="check_circle" className="text-[22px]" />
              <div>
                <p className="font-label text-label-lg">Test ride request received</p>
                <p className="font-body text-body-sm mt-0.5">{notificationNote}</p>
              </div>
            </div>

            <div id="ride-error" className={`${status === "error" ? "" : "hidden"} mt-6 rounded-lg bg-error-container border border-error p-4 text-on-error-container flex items-start gap-3`} role="alert">
              <SymbolIcon name="error" className="text-[22px]" />
              <div>
                <p className="font-label text-label-lg">Request not submitted</p>
                <p className="font-body text-body-sm mt-0.5">{submitError}</p>
              </div>
            </div>

            <form id="ride-form" className="mt-8 flex flex-col gap-5" noValidate onSubmit={handleSubmit}>
              <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden"><label>Leave this field empty<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-lg text-light-on-surface">Full name *</span>
                  <input id="r-name" name="name" type="text" required placeholder="Your full name" className="w-full min-h-[44px] px-4 py-2.5 rounded-md border border-light-outline-variant bg-light-surface font-body text-body-md focus:border-bar-black focus:ring-2 focus:ring-bar-green" /></label>
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-lg text-light-on-surface">Phone number *</span>
                  <input id="r-phone" name="phone" type="tel" required inputMode="tel" placeholder="+91 98XXX XXXXX" className="w-full min-h-[44px] px-4 py-2.5 rounded-md border border-light-outline-variant bg-light-surface font-body text-body-md focus:border-bar-black focus:ring-2 focus:ring-bar-green" /></label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-lg text-light-on-surface">Email address *</span>
                  <input id="r-email" name="email" type="email" required inputMode="email" placeholder="you@example.com" className="w-full min-h-[44px] px-4 py-2.5 rounded-md border border-light-outline-variant bg-light-surface font-body text-body-md focus:border-bar-black focus:ring-2 focus:ring-bar-green" /></label>
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-lg text-light-on-surface">Scooter model</span>
                  <PublicProductSelect defaultValue="" />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-lg text-light-on-surface">Preferred city / showroom *</span>
                  <TestRideLocationField /></label>
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-lg text-light-on-surface">Preferred date &amp; time window *</span>
                  <input id="r-date" name="preferredDate" type="datetime-local" required className="w-full min-h-[44px] px-4 py-2.5 rounded-md border border-light-outline-variant bg-light-surface font-body text-body-md focus:border-bar-black focus:ring-2 focus:ring-bar-green" /></label>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-lg text-light-on-surface">Optional message</span>
                <textarea name="message" rows={3} placeholder="Any questions or riding preferences..." className="w-full px-4 py-3 rounded-md border border-light-outline-variant bg-light-surface font-body text-body-md focus:border-bar-black focus:ring-2 focus:ring-bar-green"></textarea>
              </label>

              <label className="flex items-center gap-3 pt-1 cursor-pointer">
                <input id="r-consent" name="consent" type="checkbox" required className="mt-1 w-5 h-5 rounded-sm border-light-outline text-bar-black focus:ring-bar-green" /><span className="font-body text-body-sm text-light-on-surface-variant">
                  I agree to let BAR Green Energy Pvt. Ltd. contact me by phone or email to coordinate my requested test ride. (Valid driving license required at showroom.)
                </span>
              </label>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button type="submit" disabled={status === "submitting"} className="min-h-[48px] px-7 py-3 rounded-full bg-bar-green text-on-bar-green font-label text-label-lg hover:bg-accent-container transition-colors duration-state-change disabled:opacity-60">
                  {status === "submitting" ? "Submitting…" : "Request Test Ride"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>




  );
}
