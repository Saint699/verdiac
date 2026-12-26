"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { FOOTER_NAV, FOOTER_RESOURCES } from "@/data/verdiacData";
import {
  DiagonalArrowIcon,
  FacebookIcon,
  FooterGiantWordmark,
  InstagramIcon,
  LinkedInIcon,
  VerdiacLogo,
  XIcon,
} from "./VerdiacIcons";
import { EASE_OUT_EXPO, SPRING_SNAPPY } from "@/lib/motion";

export function FooterSection() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="overflow-hidden bg-white pt-10 lg:pt-[44px]">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-[80px]">
        {/* Top Row: Logo + Email */}
        <div className="flex flex-col gap-5 border-b border-[#003034]/16 pb-9 sm:flex-row sm:items-center sm:justify-between lg:pb-[46px]">
          <a
            href="#top"
            className="inline-flex items-center text-[#003034] transition-opacity hover:opacity-80"
            aria-label="Verdiac Home"
          >
            <VerdiacLogo />
          </a>

          <a
            href="mailto:info@verdiac.org"
            className="text-[20px] sm:text-[22px] font-normal tracking-[-0.02em] text-[#030303] transition-colors hover:text-[#003034]"
          >
            info@verdiac.org
          </a>
        </div>

        {/* Middle 4-Column Row */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-10 sm:grid-cols-2 lg:grid-cols-[302px_302px_302px_1fr] lg:gap-0 lg:py-[46px]">
          {/* Navigations */}
          <div>
            <h3 className="text-[17px] font-normal tracking-[-0.015em] text-[#003034]">
              Navigations
            </h3>
            <ul className="mt-5 space-y-3.5">
              {FOOTER_NAV.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-[14.5px] font-normal text-[#030303]/64 transition-colors hover:text-[#003034]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-[17px] font-normal tracking-[-0.015em] text-[#003034]">
              Resources
            </h3>
            <ul className="mt-5 space-y-3.5">
              {FOOTER_RESOURCES.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-[14.5px] font-normal text-[#030303]/64 transition-colors hover:text-[#003034]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Address */}
          <div className="col-span-2 sm:col-span-1">
            <h3 className="text-[17px] font-normal tracking-[-0.015em] text-[#003034]">
              Address
            </h3>
            <address className="mt-5 space-y-3.5 text-[14.5px] not-italic text-[#030303]/64">
              <p>412 Greenway Blvd, Suite 5</p>
              <p>San Diego, CA 92101</p>
              <p>United States</p>
            </address>
          </div>

          {/* Stay Connected */}
          <div className="col-span-2 sm:col-span-1">
            <h3 className="text-[17px] font-normal tracking-[-0.015em] text-[#003034]">
              Stay Connected
            </h3>
            <p className="mt-5 text-[14px] text-[#030303]/64 lg:whitespace-nowrap">
              Join our newsletter for updates on clean energy
            </p>

            <form
              onSubmit={handleSubmit}
              className="mt-5 flex items-center lg:justify-end"
              noValidate
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (subscribed) setSubscribed(false);
                }}
                placeholder={
                  subscribed ? "Subscribed — thank you!" : "Enter email address"
                }
                className="h-12 w-full flex-1 rounded-full border border-[#003034]/16 bg-white px-5 text-[14px] text-[#003034] placeholder:text-[#030303]/45 transition-colors focus:border-[#003034]/50 focus:outline-none"
              />
              <motion.button
                type="submit"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.93 }}
                transition={SPRING_SNAPPY}
                aria-label="Subscribe to newsletter"
                className={`inline-flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full border transition-colors ${
                  subscribed
                    ? "border-[#003034] bg-[#003034] text-[#C2F86D]"
                    : "border-[#003034]/16 bg-white text-[#003034] hover:border-[#003034] hover:bg-[#003034] hover:text-white"
                }`}
              >
                {subscribed ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <DiagonalArrowIcon className="h-[14px] w-[14px]" />
                )}
              </motion.button>
            </form>
          </div>
        </div>

        {/* Bottom Copyright, Legal & Social Row aligned to same 4-column grid */}
        <div className="grid grid-cols-1 gap-5 py-8 sm:grid-cols-2 lg:grid-cols-[302px_302px_302px_1fr] lg:items-center lg:gap-0 lg:pt-[18px] lg:pb-[44px]">
          <p className="text-[14px] text-[#030303]">
            Copyright © Verdiac 2025
          </p>

          <div className="flex flex-wrap items-center gap-6 text-[14px] text-[#030303]/64 lg:col-span-2">
            <a href="#top" className="transition-colors hover:text-[#003034]">
              Privacy Policy
            </a>
            <a href="#top" className="transition-colors hover:text-[#003034]">
              Terms of Service
            </a>
            <a href="#top" className="transition-colors hover:text-[#003034]">
              Cookies
            </a>
          </div>

          <div className="flex items-center gap-7 text-[#003034] lg:justify-end">
            {[
              { label: "X", Icon: XIcon, href: "#top" },
              { label: "Facebook", Icon: FacebookIcon, href: "#top" },
              { label: "LinkedIn", Icon: LinkedInIcon, href: "#top" },
              { label: "Instagram", Icon: InstagramIcon, href: "#top" },
            ].map(({ label, Icon, href }) => (
              <motion.a
                key={label}
                href={href}
                aria-label={label}
                whileHover={{ y: -2, scale: 1.08 }}
                whileTap={{ scale: 0.94 }}
                transition={SPRING_SNAPPY}
                className="inline-flex items-center justify-center transition-opacity hover:opacity-70"
              >
                <Icon className="h-5 w-5" />
              </motion.a>
            ))}
          </div>
        </div>
      </div>

      {/* Full-bleed Giant Cropped Footer Wordmark */}
      <motion.div
        initial={{ y: 24 }}
        whileInView={{ y: 0 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 0.85, ease: EASE_OUT_EXPO }}
        className="w-full overflow-hidden text-[#003034] leading-none"
      >
        <FooterGiantWordmark className="block w-full h-auto" />
      </motion.div>
    </footer>
  );
}
