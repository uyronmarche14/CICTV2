// Hero section animation variants for Framer Motion
// Optimized for smoother fade-in and scroll-down animations

export const heroAnimations = {
  // Container animation with refined staggering
  container: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94], // Custom cubic-bezier for smoother easing
      },
    },
  },

  // Enhanced fade up animation with smoother easing
  fadeUp: {
    hidden: {
      opacity: 0,
      y: 40,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1.2,
        ease: [0.25, 0.46, 0.45, 0.94],
        opacity: { duration: 1.0 },
        y: { duration: 1.2 },
      },
    },
  },

  // Smoother scale animation for main title
  scaleIn: {
    hidden: {
      opacity: 0,
      scale: 0.85,
    },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 1.4,
        ease: [0.25, 0.46, 0.45, 0.94],
        scale: {
          type: "spring",
          stiffness: 100,
          damping: 15,
          mass: 1,
        },
        opacity: { duration: 1.2 },
      },
    },
  },

  // Enhanced slide from left
  slideLeft: {
    hidden: {
      opacity: 0,
      x: -80,
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 1.1,
        ease: [0.25, 0.46, 0.45, 0.94],
        x: {
          type: "spring",
          stiffness: 120,
          damping: 20,
        },
        opacity: { duration: 1.0 },
      },
    },
  },

  // Enhanced slide from right
  slideRight: {
    hidden: {
      opacity: 0,
      x: 80,
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 1.1,
        ease: [0.25, 0.46, 0.45, 0.94],
        x: {
          type: "spring",
          stiffness: 120,
          damping: 20,
        },
        opacity: { duration: 1.0 },
      },
    },
  },

  // Enhanced bounce animation for scroll indicator
  bounce: {
    animate: {
      y: [0, 12, 0],
      scale: [1, 1.1, 1],
      transition: {
        duration: 2.0,
        repeat: Infinity,
        ease: [0.25, 0.46, 0.45, 0.94],
        times: [0, 0.5, 1],
      },
    },
  },

  // Smooth scroll-down animation for "Tara na!" section
  scrollDown: {
    hidden: {
      opacity: 0,
      y: 30,
      scale: 0.9,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 1.3,
        delay: 0.8, // Appears after other elements
        ease: [0.25, 0.46, 0.45, 0.94],
        scale: {
          type: "spring",
          stiffness: 150,
          damping: 25,
        },
        opacity: { duration: 1.1 },
      },
    },
  },

  // Enhanced hover animations with smoother transitions
  hover: {
    titleHover: {
      scale: 1.03,
      y: -2,
      filter: "brightness(1.1)",
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 25,
        mass: 0.8,
      },
    },

    subtitleHover: {
      scale: 1.02,
      y: -1,
      rotate: [0, -0.5, 0.5, 0],
      filter: "brightness(1.05)",
      transition: {
        scale: {
          type: "spring",
          stiffness: 350,
          damping: 20,
        },
        rotate: {
          duration: 0.6,
          ease: [0.25, 0.46, 0.45, 0.94],
        },
        y: { duration: 0.3 },
        filter: { duration: 0.3 },
      },
    },

    textHover: {
      scale: 1.08,
      y: -3,
      color: "var(--primary)",
      filter: "brightness(1.2)",
      transition: {
        type: "spring",
        stiffness: 500,
        damping: 30,
        mass: 0.6,
      },
    },

    chevronHover: {
      scale: 1.3,
      y: -5,
      rotate: 180,
      color: "var(--primary)",
      filter: "brightness(1.3) drop-shadow(0 0 8px var(--primary))",
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 20,
        mass: 0.7,
      },
    },
  },
};

// Enhanced viewport settings for smoother intersection detection
export const viewportSettings = {
  once: true,
  amount: 0.2, // Trigger earlier for smoother experience
  margin: "-50px", // Reduced margin for earlier trigger
};

// Custom easing curves for different animation types
export const easingCurves = {
  smooth: [0.25, 0.46, 0.45, 0.94], // Main smooth easing
  bounce: [0.68, -0.55, 0.265, 1.55], // Subtle bounce
  elastic: [0.175, 0.885, 0.32, 1.275], // Elastic feel
  sharp: [0.4, 0, 0.2, 1], // Sharp but smooth
};
