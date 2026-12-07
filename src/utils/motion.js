/**
 * Cinematic Motion Utilities & Framer Motion Variants
 * Easing: [0.16, 1, 0.3, 1] custom cinematic cubic-bezier curve
 * GPU-friendly properties only: opacity, transform, y, scale, rotateX
 */

export const CINEMATIC_EASE = [0.16, 1, 0.3, 1];

export const VIEWPORT_DEFAULT = {
  once: true,
  margin: "-50px",
};

export const VIEWPORT_EARLY = {
  once: true,
  amount: 0.1,
  margin: "-50px",
};

/**
 * Ambient Breathing Glow Animation
 */
export const ambientGlowVariants = (isDarkMode) => ({
  animate: {
    scale: [1, 1.07, 1],
    opacity: isDarkMode ? [0.18, 0.28, 0.18] : [0.06, 0.12, 0.06],
    transition: {
      duration: 10,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
});

/**
 * Hero Headline Stagger & Word/Line Reveal
 */
export const heroHeadlineStagger = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.12,
    },
  },
};

export const heroWordReveal = {
  hidden: {
    opacity: 0,
    y: 28,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: CINEMATIC_EASE,
    },
  },
};

/**
 * Hero Subtitle and CTA Cascading Entrance (y: 30 -> 0)
 */
export const heroCascade = (delay = 0) => ({
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      delay,
      ease: CINEMATIC_EASE,
    },
  },
});

/**
 * Stagger Container for Card Groups
 */
export const staggerContainer = (staggerChildren = 0.09, delayChildren = 0) => ({
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren,
      delayChildren,
    },
  },
});

/**
 * Card Upward Reveal
 */
export const cardEntrance = {
  hidden: {
    opacity: 0,
    y: 32,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: CINEMATIC_EASE,
    },
  },
};

/**
 * Tech Badge & Pill Entrance Transition
 */
export const badgeStaggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.035,
      delayChildren: 0.05,
    },
  },
};

export const badgePillEntrance = {
  hidden: {
    opacity: 0,
    y: 10,
    scale: 0.94,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.35,
      ease: CINEMATIC_EASE,
    },
  },
};

/**
 * Project Showcase: Perspective Entrance with restrained rotateX
 */
export const perspectiveGridContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.05,
    },
  },
};

export const perspectiveCardEntrance = {
  hidden: {
    opacity: 0,
    y: 36,
    rotateX: 6,
  },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: {
      duration: 0.8,
      ease: CINEMATIC_EASE,
    },
  },
};

/**
 * Standard Section Transition
 */
export const sectionHeaderReveal = {
  hidden: {
    opacity: 0,
    y: 28,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: CINEMATIC_EASE,
    },
  },
};

