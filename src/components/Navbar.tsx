"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/data/verdiacData";
import { VerdiacLogo } from "./VerdiacIcons";
import { PillArrowButton } from "./PillArrowButton";
import { SPRING_TACTILE } from "@/lib/motion";

interface NavbarProps {
  onGetInvolved: () => void;
}

export function Navbar({ onGetInvolved }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 right-0 left-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-[#C2F86D]/90 backdrop-blur-md border-b border-[#003034]/10 py-3"
            : "bg-transparent py-4"
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-[56px]">
          <motion.a
            href="#top"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            transition={SPRING_TACTILE}
            className="inline-flex items-center text-[#003034] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#003034] rounded-md"
            aria-label="Verdiac Home"
          >
            <VerdiacLogo />
          </motion.a>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-8"
          >
            {NAV_LINKS.map((link) => (
              <motion.a
                key={link.label}
                href={link.href}
                whileHover={{ y: -1 }}
                transition={SPRING_TACTILE}
                className="relative py-1 text-[15px] font-normal text-[#003034] transition-opacity hover:opacity-75 whitespace-nowrap after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-full after:origin-left after:scale-x-0 after:bg-[#003034] after:transition-transform after:duration-200 hover:after:scale-x-100"
              >
                {link.label}
              </motion.a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center">
            <PillArrowButton
              label="Get Involved"
              variant="dark"
              onClick={onGetInvolved}
            />
          </div>

          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#003034] text-white lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </motion.button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#003034]/40 backdrop-blur-sm lg:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={SPRING_TACTILE}
              onClick={(e) => e.stopPropagation()}
              className="ml-auto flex h-full w-full max-w-xs flex-col justify-between bg-[#C2F86D] p-6 shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between">
                  <VerdiacLogo className="text-[#003034]" />
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.92 }}
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#003034] text-white"
                  >
                    <X className="h-5 w-5" />
                  </motion.button>
                </div>

                <nav className="mt-12 flex flex-col gap-5">
                  {NAV_LINKS.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="text-2xl font-medium tracking-[-0.02em] text-[#003034]"
                    >
                      {link.label}
                    </a>
                  ))}
                </nav>
              </div>

              <PillArrowButton
                label="Get Involved"
                variant="dark"
                onClick={() => {
                  setMobileOpen(false);
                  onGetInvolved();
                }}
              />
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
