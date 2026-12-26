"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { DiagonalArrowIcon } from "./VerdiacIcons";
import { SPRING_SNAPPY } from "@/lib/motion";

export type PillButtonVariant =
  | "dark"
  | "light"
  | "outline-white"
  | "outline-dark";

interface PillArrowButtonProps {
  label: string;
  variant?: PillButtonVariant;
  onClick?: (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => void;
  href?: string;
  className?: string;
  type?: "button" | "submit";
  ariaLabel?: string;
}

const VARIANT_CLASSES: Record<
  PillButtonVariant,
  { pill: string; circle: string }
> = {
  dark: {
    pill: "bg-[#003034] text-white border border-[#003034]",
    circle: "bg-[#003034] text-white border border-[#003034]",
  },
  light: {
    pill: "bg-white text-[#003034] border border-white",
    circle: "bg-white text-[#003034] border border-white",
  },
  "outline-white": {
    pill: "bg-transparent text-white border border-white hover:bg-white/10",
    circle: "bg-transparent text-white border border-white group-hover:bg-white/10",
  },
  "outline-dark": {
    pill: "bg-transparent text-[#003034] border border-[#003034] hover:bg-[#003034]/[0.05]",
    circle: "bg-transparent text-[#003034] border border-[#003034] group-hover:bg-[#003034]/[0.05]",
  },
};

export function PillArrowButton({
  label,
  variant = "dark",
  onClick,
  href,
  className = "",
  type = "button",
  ariaLabel,
}: PillArrowButtonProps) {
  const [hovered, setHovered] = useState(false);
  const styles = VARIANT_CLASSES[variant];

  const inner = (
    <>
      <span
        className={`inline-flex h-12 items-center justify-center rounded-full px-6 text-[15px] font-normal leading-none whitespace-nowrap transition-colors duration-200 ${styles.pill}`}
      >
        {label}
      </span>
      <motion.span
        animate={{ x: hovered ? 4 : 0 }}
        transition={SPRING_SNAPPY}
        className={`relative inline-flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full transition-colors duration-200 ${styles.circle}`}
      >
        <motion.span
          animate={{
            x: hovered ? 16 : 0,
            y: hovered ? -16 : 0,
            opacity: hovered ? 0 : 1,
          }}
          transition={SPRING_SNAPPY}
          className="inline-flex items-center justify-center"
        >
          <DiagonalArrowIcon className="h-[14px] w-[14px]" />
        </motion.span>
        <motion.span
          initial={{ x: -16, y: 16, opacity: 0 }}
          animate={{
            x: hovered ? 0 : -16,
            y: hovered ? 0 : 16,
            opacity: hovered ? 1 : 0,
          }}
          transition={SPRING_SNAPPY}
          className="absolute inset-0 inline-flex items-center justify-center"
          aria-hidden="true"
        >
          <DiagonalArrowIcon className="h-[14px] w-[14px]" />
        </motion.span>
      </motion.span>
    </>
  );

  const sharedClass = `group inline-flex cursor-pointer items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003034] rounded-full ${className}`;

  if (href) {
    return (
      <motion.a
        href={href}
        onClick={onClick}
        onHoverStart={() => setHovered(true)}
        onHoverEnd={() => setHovered(false)}
        whileTap={{ scale: 0.965 }}
        transition={SPRING_SNAPPY}
        aria-label={ariaLabel || label}
        className={sharedClass}
      >
        {inner}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileTap={{ scale: 0.965 }}
      transition={SPRING_SNAPPY}
      aria-label={ariaLabel || label}
      className={sharedClass}
    >
      {inner}
    </motion.button>
  );
}
