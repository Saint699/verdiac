import type { Transition, Variants } from "framer-motion";

export const SPRING_TACTILE: Transition = {
  type: "spring",
  stiffness: 340,
  damping: 32,
  mass: 0.85,
};

export const SPRING_SNAPPY: Transition = {
  type: "spring",
  stiffness: 460,
  damping: 30,
  mass: 0.7,
};

export const SPRING_GENTLE: Transition = {
  type: "spring",
  stiffness: 200,
  damping: 26,
  mass: 1,
};

export const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const REVEAL_UP: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      delay,
      ease: EASE_OUT_EXPO,
    },
  }),
};

export const MASK_LINE: Variants = {
  hidden: { y: "105%", opacity: 0 },
  visible: (delay = 0) => ({
    y: "0%",
    opacity: 1,
    transition: {
      duration: 0.78,
      delay,
      ease: EASE_OUT_EXPO,
    },
  }),
};
