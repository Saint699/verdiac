"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { HERO_STATS } from "@/data/verdiacData";
import { MouseScrollIcon, VerdiacWatermark } from "./VerdiacIcons";
import { EASE_OUT_EXPO, SPRING_GENTLE } from "@/lib/motion";

const BIG_ROTORS = [
  {
    id: "mill-1",
    left: "17.55%",
    top: "25.78%",
    width: "23.3%",
    duration: "16s",
    delay: "-1.5s",
  },
  {
    id: "mill-2",
    left: "66.95%",
    top: "38.40%",
    width: "17.1%",
    duration: "13.5s",
    delay: "-5.2s",
  },
  {
    id: "mill-3",
    left: "93.20%",
    top: "45.16%",
    width: "13.4%",
    duration: "11.5s",
    delay: "-8.4s",
  },
];

// Pure locked 16:9 geometry (never mix competing w + min-h) shared by the clipped base
// photo and unclipped breakout layer so rotors stay 100% welded to hubs on every screen.
const SCENE_CLASS =
  "absolute bottom-[-18px] left-1/2 aspect-[16/9] h-[126%] w-auto max-w-none -translate-x-[66.95%] sm:bottom-[-24px] sm:h-[145%] sm:-translate-x-[62%] lg:bottom-[-30px] lg:left-0 lg:h-auto lg:w-full lg:translate-x-0 origin-bottom will-change-transform";

function AnimatedCounter({
  value,
  suffix,
  decimals = 0,
}: {
  value: number;
  suffix: string;
  decimals?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!inView) return;
    const duration = 1100;
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(value * eased);
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  const formatted =
    decimals > 0 ? display.toFixed(decimals) : Math.round(display).toString();

  return (
    <span ref={ref} className="tabular-nums">
      {formatted}
      {suffix}
    </span>
  );
}

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.05]);
  const watermarkY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const watermarkRotate = useTransform(scrollYProgress, [0, 1], [0, 6]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#C2F86D] pt-20 lg:pt-[80px]"
    >
      {/* Decorative Verdiac watermark matching exact SVG geometry */}
      <motion.div
        style={{ y: watermarkY, rotate: watermarkRotate }}
        className="pointer-events-none absolute top-[118px] right-[-4px] lg:right-[max(0px,calc(50%-720px))] z-0 w-[340px] sm:w-[460px] lg:w-[591px] text-[#003034] opacity-[0.08]"
      >
        <VerdiacWatermark className="h-auto w-full" />
      </motion.div>

      {/* Top Headline Row — sits crisply above breakout blades for 100% legibility */}
      <div className="relative z-20 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-[80px] pt-8 pb-7 lg:pt-[76px] lg:pb-[52px]">
        <div className="flex flex-col gap-5 sm:gap-6 lg:flex-row lg:items-end lg:justify-between">
          <h1 className="max-w-[740px] text-[36px] sm:text-[52px] lg:text-[74px] font-normal leading-[1.08] lg:leading-[1.06] tracking-[-0.03em] text-[#003034]">
            <span className="block overflow-hidden pb-[0.14em] -mb-[0.14em]">
              <motion.span
                className="block"
                initial={{ y: "30%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.72, ease: EASE_OUT_EXPO }}
              >
                Leading the Shift to
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-[0.14em] -mb-[0.14em]">
              <motion.span
                className="block"
                initial={{ y: "30%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.78, delay: 0.08, ease: EASE_OUT_EXPO }}
              >
                Renewable Power
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ y: 16 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: EASE_OUT_EXPO }}
            className="max-w-[470px] text-[16px] sm:text-[18px] font-normal leading-[1.52] text-[#003034]/65 lg:mb-1"
          >
            At Verdiac, we{" "}
            <strong className="font-semibold text-[#003034]">empower</strong>{" "}
            communities and industries with{" "}
            <strong className="font-semibold text-[#003034]">
              renewable energy
            </strong>{" "}
            innovations.
          </motion.p>
        </div>
      </div>

      {/* Bottom Hero Media Frame + Unclipped Breakout Windmill Overlay */}
      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[40px]">
        <motion.div
          initial={{ y: 24, scale: 0.99 }}
          animate={{ y: 0, scale: 1 }}
          transition={{ duration: 0.85, ease: EASE_OUT_EXPO }}
          className="relative flex min-h-[500px] sm:min-h-[450px] lg:h-[434px] lg:min-h-0 w-full flex-col justify-end"
        >
          {/* 1. Clipped rounded card containing blade-free base photo & dark gradient scrim */}
          <div className="pointer-events-none absolute inset-0 z-[5] overflow-hidden rounded-t-[20px] bg-[#4D86BA]">
            <motion.div
              style={{ y: imageY, scale: imageScale }}
              className={SCENE_CLASS}
            >
              <img
                src="/images/hero-windmills-base.webp"
                alt="Wind turbines standing in lush green farmland under a clear blue sky"
                className="h-full w-full object-cover"
              />
            </motion.div>

            {/* Scrim leaves clear sky/windmills above and strong legibility behind stats */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(3,3,3,0) 18%, rgba(3,3,3,0.35) 45%, rgba(3,3,3,0.88) 76%, rgba(3,3,3,0.95) 100%)",
              }}
            />
          </div>

          {/* 2. Unclipped breakout overlay: towers & 3 looping rotors rise cleanly onto the lime green hero */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[8] overflow-visible"
          >
            <motion.div
              style={{ y: imageY, scale: imageScale }}
              className={SCENE_CLASS}
            >
              <img
                src="/images/hero-windmills-towers-cutout.webp"
                alt=""
                className="h-full w-full object-cover"
              />

              {BIG_ROTORS.map((rotor) => (
                <div
                  key={rotor.id}
                  style={{
                    left: rotor.left,
                    top: rotor.top,
                    width: rotor.width,
                  }}
                  className="absolute aspect-square -translate-x-1/2 -translate-y-1/2"
                >
                  <img
                    src="/images/hero-rotor.webp"
                    alt=""
                    className="h-full w-full object-contain animate-turbine-spin"
                    style={{
                      animationDuration: rotor.duration,
                      animationDelay: rotor.delay,
                    }}
                  />
                </div>
              ))}
            </motion.div>
          </div>

          {/* 3. Bottom Stats & Explore More in normal flow on mobile so frame always fits text */}
          <div className="relative z-[12] flex flex-col gap-6 pt-[220px] px-6 pb-8 sm:pt-[190px] sm:px-10 sm:pb-12 md:flex-row md:items-end md:justify-between lg:pt-0 lg:px-[40px] lg:pb-[76px]">
            <div className="flex flex-wrap items-end gap-x-8 gap-y-5 sm:gap-x-10 lg:gap-x-[56px]">
              {HERO_STATS.map((stat, i) => (
                <motion.div
                  key={stat.boldLabel}
                  initial={{ y: 18 }}
                  animate={{ y: 0 }}
                  transition={{
                    duration: 0.65,
                    delay: 0.2 + i * 0.06,
                    ease: EASE_OUT_EXPO,
                  }}
                  className="text-white"
                >
                  <div className="text-[32px] sm:text-[38px] lg:text-[42px] font-normal leading-[1.08] tracking-[-0.02em]">
                    <AnimatedCounter
                      value={stat.value}
                      suffix={stat.suffix}
                      decimals={stat.decimals}
                    />
                  </div>
                  <p className="mt-2 text-[13px] sm:text-[14px] leading-snug sm:whitespace-nowrap">
                    <span className="font-semibold text-white">
                      {stat.boldLabel}
                    </span>{" "}
                    <span className="font-normal text-white/75">
                      {stat.mutedLabel}
                    </span>
                  </p>
                </motion.div>
              ))}
            </div>

            <motion.a
              href="#solutions"
              initial={{ y: 12 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: EASE_OUT_EXPO }}
              whileHover={{ y: -2 }}
              className="group inline-flex cursor-pointer items-center gap-3 self-start text-[14px] font-normal text-white transition-opacity hover:opacity-85 md:self-auto whitespace-nowrap"
            >
              <motion.span
                animate={{ y: [0, 4, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 2.2,
                  ease: "easeInOut",
                }}
                className="inline-flex items-center justify-center"
              >
                <MouseScrollIcon className="h-[22px] w-[18px]" />
              </motion.span>
              <motion.span transition={SPRING_GENTLE}>Explore More</motion.span>
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
