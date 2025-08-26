"use client";

import { motion, MotionProps } from "framer-motion";
import { useEffect, useState } from "react";

interface OptimizedMotionProps extends MotionProps {
  children: React.ReactNode;
  className?: string;
  reduceMotion?: boolean;
  enableGPU?: boolean;
}

// Performance-optimized motion wrapper
export const OptimizedMotion = ({
  children,
  className,
  reduceMotion = false,
  enableGPU = true,
  ...motionProps
}: OptimizedMotionProps) => {
  const [shouldAnimate, setShouldAnimate] = useState(true);

  useEffect(() => {
    // Check for reduced motion preference
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setShouldAnimate(!mediaQuery.matches && !reduceMotion);

    const handleChange = () => {
      setShouldAnimate(!mediaQuery.matches && !reduceMotion);
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, [reduceMotion]);

  // GPU acceleration styles
  const gpuStyles = enableGPU
    ? {
        transform: "translateZ(0)",
        willChange: "transform, opacity",
      }
    : {};

  if (!shouldAnimate) {
    return (
      <div className={className} style={gpuStyles}>
        {children}
      </div>
    );
  }

  return (
    <motion.div className={className} style={gpuStyles} {...motionProps}>
      {children}
    </motion.div>
  );
};

// Lazy motion component for better performance
export const LazyMotion = ({ children, ...props }: OptimizedMotionProps) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) {
    return <div className={props.className}>{children}</div>;
  }

  return <OptimizedMotion {...props}>{children}</OptimizedMotion>;
};
