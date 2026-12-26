"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

const SMOOTH_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface SmoothCollapseProps {
  isOpen: boolean;
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
}

/**
 * Interruptible CSS Grid accordion collapse/expand.
 * Avoids Framer Motion height:"auto" measurement snaps and keeps children mounted
 * so images never re-decode or flash blank when toggled rapidly.
 */
export function SmoothCollapse({
  isOpen,
  children,
  className = "",
  innerClassName = "",
}: SmoothCollapseProps) {
  return (
    <div
      aria-hidden={!isOpen}
      style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
      className={`grid transition-[grid-template-rows] duration-[620ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${className}`}
    >
      <div className="min-h-0 overflow-hidden">
        <div
          className={`transition-[opacity,transform] ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isOpen
              ? "translate-y-0 opacity-100 duration-[540ms] delay-[60ms]"
              : "-translate-y-2 opacity-0 duration-[260ms] pointer-events-none"
          } ${innerClassName}`}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

export interface CrossfadeImageItem {
  src: string;
  alt: string;
  objectPosition?: string;
}

interface SmoothImageCrossfadeProps {
  images: CrossfadeImageItem[];
  activeIndex: number;
  className?: string;
  imgClassName?: string;
}

/**
 * Simultaneous overlapping image crossfade with pre-decoded hidden images.
 * Keeps the outgoing photo at solid opacity:1 beneath the incoming photo so
 * the container background color NEVER bleeds through during transitions.
 */
export function SmoothImageCrossfade({
  images,
  activeIndex,
  className = "",
  imgClassName = "",
}: SmoothImageCrossfadeProps) {
  const [state, setState] = useState({
    current: activeIndex,
    prev: activeIndex,
    step: 0,
  });

  useEffect(() => {
    setState((s) => {
      if (s.current === activeIndex) return s;
      return {
        current: activeIndex,
        prev: s.current,
        step: s.step + 1,
      };
    });
  }, [activeIndex]);

  const outgoing = images[state.prev] ?? images[0];
  const incoming = images[state.current] ?? images[0];

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Pre-warm & decode all images so rapid switches never stall or flash */}
      {images.map((img) => (
        <img
          key={`preload-${img.src}`}
          src={img.src}
          alt=""
          aria-hidden="true"
          loading="eager"
          decoding="async"
          className="pointer-events-none absolute h-0 w-0 opacity-0"
        />
      ))}

      {/* Outgoing layer stays solid at opacity:1 — zero background color bleed */}
      {state.step > 0 && (
        <img
          src={outgoing.src}
          alt=""
          aria-hidden="true"
          loading="eager"
          decoding="async"
          style={{ objectPosition: outgoing.objectPosition }}
          className={`absolute inset-0 z-[1] h-full w-full object-cover ${imgClassName}`}
        />
      )}

      {/* Incoming layer smoothly dissolves over the outgoing image */}
      <motion.img
        key={`${incoming.src}-${state.step}`}
        src={incoming.src}
        alt={incoming.alt}
        loading="eager"
        decoding="async"
        initial={
          state.step === 0
            ? { opacity: 1, scale: 1 }
            : { opacity: 0, scale: 1.03 }
        }
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.78, ease: SMOOTH_EASE }}
        style={{ objectPosition: incoming.objectPosition }}
        className={`absolute inset-0 z-[2] h-full w-full object-cover will-change-transform ${imgClassName}`}
      />
    </div>
  );
}
