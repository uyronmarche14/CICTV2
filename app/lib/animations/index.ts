// Animation library exports
export { heroAnimations, viewportSettings } from "./hero-animations";
export {
  sectionAnimations,
  scrollAnimations,
  interactiveAnimations,
} from "./section-animations";
// export { OptimizedMotion, LazyMotion } from "./motion-wrapper"; // Disabled to fix hydration

// Common animation utilities
export const commonAnimations = {
  // Page transition
  pageTransition: {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
    exit: {
      opacity: 0,
      y: -20,
      transition: { duration: 0.4, ease: "easeIn" },
    },
  },

  // Stagger container
  staggerContainer: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  },

  // Fade in up
  fadeInUp: {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  },

  // Scale fade
  scaleFade: {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  },
};

// Performance optimized animation settings
export const performanceSettings = {
  // Reduce motion for accessibility
  reducedMotion: {
    transition: { duration: 0.01 },
  },

  // Mobile optimized
  mobile: {
    transition: { duration: 0.4, ease: "easeOut" },
  },

  // Desktop optimized
  desktop: {
    transition: { duration: 0.6, ease: "easeOut" },
  },
};
