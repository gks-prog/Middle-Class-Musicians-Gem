"use client";

import { useState } from "react";
import Link from "next/link";
import { siteConfig } from "@/lib/site";
import { InstagramIcon, PhoneIcon } from "./ContactIcons";

export default function Footer() {
  const year = new Date().getFullYear();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [btnText, setBtnText] = useState("Send Inquiry");

  const handleWhatsAppSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setIsSubmitting(true);
    setBtnText("Opening WhatsApp...");
    const formData = new FormData(form);
    const waText = [
      "New Studio Enquiry",
      "",
      `Name: ${formData.get("name")}`,
      `Service: ${formData.get("service")}`,
      `Project: ${formData.get("message")}`,
    ].join("\n");
    window.open(`${siteConfig.whatsapp}?text=${encodeURIComponent(waText)}`, "_blank", "noopener,noreferrer");
    setBtnText("WhatsApp Opened ✓");
    window.setTimeout(() => {
      setIsSubmitting(false);
      setBtnText("Send Inquiry");
      form.reset();
    }, 2500);
  };

  return (
    <footer id="contact" className="relative z-10 w-full border-t border-white/5 bg-[#0c0c10]">
      <div className="container mx-auto border-b border-white/5 px-6 pt-16 pb-16 sm:pt-20">
        <div className="relative grid grid-cols-1 gap-12 overflow-hidden rounded-[2rem] border border-white/5 bg-[#15151c] p-7 shadow-2xl md:p-12 lg:grid-cols-2 lg:gap-16">
          <div className="pointer-events-none absolute right-0 top-0 h-[32rem] w-[32rem] -translate-y-1/2 translate-x-1/3 rounded-full bg-[#d4a857]/10 blur-[100px]" />
          <div className="relative z-10">
            <span className="mb-4 block font-head text-sm uppercase tracking-[0.2em] text-[#d4a857]">Connect</span>
            <h2 className="mb-6 font-head text-5xl leading-none md:text-7xl">Let’s make something <em className="not-italic text-[#d4a857]">iconic.</em></h2>
            <p className="mb-10 max-w-md text-sm leading-relaxed text-gray-400">Tell us what you want to record, produce, or learn. Your enquiry opens in WhatsApp so you can review it before sending.</p>
            <a href={siteConfig.whatsapp} target="_blank" rel="noopener noreferrer" className="group flex w-fit items-center gap-4 rounded-2xl border border-white/5 bg-[#07070a] p-4 pr-8 transition hover:border-[#d4a857]/50">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#15151c] font-head text-xl text-[#d4a857] transition group-hover:scale-110">WA</span>
              <span><strong className="block text-sm text-white">WhatsApp Direct</strong><span className="mt-1 block font-mono text-xs text-gray-500">{siteConfig.phoneDisplay}</span></span>
            </a>
          </div>

          <form onSubmit={handleWhatsAppSubmit} className="relative z-10 flex flex-col gap-5" aria-label="Studio enquiry form">
            <label htmlFor="footer-name" className="sr-only">Your name or artist name</label>
            <input id="footer-name" type="text" name="name" required autoComplete="name" placeholder="Your Name / Artist Name" className="w-full rounded-2xl border border-white/10 bg-[#07070a] p-5 text-white transition focus:border-[#d4a857] focus:outline-none" />
            <label htmlFor="footer-service" className="sr-only">Required service</label>
            <select id="footer-service" name="service" required defaultValue="" className="w-full cursor-pointer appearance-none rounded-2xl border border-white/10 bg-[#07070a] p-5 text-gray-300 transition focus:border-[#d4a857] focus:outline-none">
              <option value="" disabled>Select a Service</option>
              <option value="Recording & Mixing">Recording & Mixing</option>
              <option value="Beat Production">Beat Production</option>
              <option value="Video Production">Video Production</option>
              <option value="Artist Management">Artist Management</option>
              <option value="Music Courses">Academy / Courses</option>
            </select>
            <label htmlFor="footer-message" className="sr-only">Project details</label>
            <textarea id="footer-message" name="message" required rows={4} maxLength={1200} placeholder="Tell us about your project or vision..." className="w-full resize-none rounded-2xl border border-white/10 bg-[#07070a] p-5 text-white transition focus:border-[#d4a857] focus:outline-none" />
            <button type="submit" disabled={isSubmitting} className="mt-2 w-full rounded-2xl bg-white py-5 font-bold uppercase tracking-widest text-black transition hover:-translate-y-1 hover:bg-[#d4a857] disabled:opacity-50">{btnText}</button>
          </form>
        </div>
      </div>

      <div className="container mx-auto px-6 pt-14 pb-10">
        <div className="mb-16 grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-[0.8fr_0.55fr_1.65fr] lg:gap-10">
          <div>
            <h3 className="mb-4 flex items-center gap-2 font-head text-4xl tracking-widest"><span className="text-[#d4a857]">MCM</span> STUDIO</h3>
            <p className="mb-7 max-w-sm text-sm leading-relaxed text-gray-400">Music recording studio in Uttam Nagar, West Delhi for vocal recording, music production, mixing, mastering, and custom beats. Built for sound. Designed for vision.</p>
            <div className="flex flex-wrap gap-6 text-xs font-bold uppercase tracking-[0.16em] text-gray-500">
              <a href={siteConfig.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 transition hover:text-white"><InstagramIcon />Instagram</a>
              <a href={`tel:${siteConfig.phoneE164}`} className="inline-flex min-h-11 items-center gap-2 transition hover:text-white"><PhoneIcon />Call</a>
            </div>
            <p className="mt-3 font-mono text-xs text-gray-500">{siteConfig.phoneDisplay}</p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-col gap-3 font-head text-2xl uppercase tracking-widest text-gray-400">
            {["Studio", "Services", "Portfolio", "Blogs", "Courses"].map((link) => (
              <Link key={link} href={`/${link.toLowerCase()}`} className="w-fit transition hover:translate-x-1 hover:text-white">{link}</Link>
            ))}
          </nav>

          <section aria-labelledby="mcm-location-heading" className="min-w-0">
            <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="eyebrow mb-2">Visit the studio</span>
                <h4 id="mcm-location-heading" className="font-head text-3xl text-white">Find MCM in Uttam Nagar</h4>
                <address className="mt-2 max-w-xl text-sm not-italic leading-6 text-gray-400">{siteConfig.address.streetAddress}, New Delhi, Delhi 110059, India</address>
              </div>
              <a href={siteConfig.maps} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-full border border-[#d4a857]/40 px-5 text-xs font-bold uppercase tracking-widest text-[#d4a857] transition hover:bg-[#d4a857] hover:text-black">Get directions ↗</a>
            </div>
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#15151c]">
              <iframe title="Middle Class Musicians location map, Om Vihar Uttam Nagar Delhi" src={siteConfig.mapEmbed} width="100%" height="176" loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="block h-44 w-full border-0" />
              <div className="flex items-center justify-between gap-3 p-4">
                <span className="text-xs text-gray-400">261, Gali No. 19, Om Vihar, Uttam Nagar</span>
                <a href={siteConfig.maps} target="_blank" rel="noopener noreferrer" className="shrink-0 text-xs font-bold uppercase tracking-widest text-[#d4a857] hover:text-white">Directions ↗</a>
              </div>
            </div>
          </section>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 text-center text-xs font-semibold uppercase tracking-widest text-gray-600 sm:flex-row sm:text-left">
          <span>© {year} Middle Class Musicians.</span>
          <span>Om Vihar · Uttam Nagar · New Delhi · 110059</span>
        </div>
      </div>
    </footer>
  );
}
