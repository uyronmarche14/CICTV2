"use client";

import React, { Suspense, lazy } from "react";
import Sidebar from "./sideNavigation";

// Lazy load sections for better performance
const HeroSection = lazy(
  () => import("@/app/components/sections/hero-section")
);
const AboutSection = lazy(
  () => import("@/app/components/sections/about-section")
);
const FeaturesSection = lazy(
  () => import("@/app/components/sections/features-section")
);
const FooterSection = lazy(() => import("@/app/components/layout/footer"));

// Loading component
const SectionSkeleton = () => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="animate-pulse">
      <div className="h-8 bg-gray-700 rounded w-64 mb-4"></div>
      <div className="h-4 bg-gray-700 rounded w-48 mb-2"></div>
      <div className="h-4 bg-gray-700 rounded w-56"></div>
    </div>
  </div>
);

interface OptimizedLayoutProps {
  children?: React.ReactNode;
}

const OptimizedLayout = ({ children }: OptimizedLayoutProps) => {
  return (
    <div className="min-h-screen bg-black">
      <main className="relative">
        {!children && <Sidebar />}

        {children ? (
          children
        ) : (
          <>
            <Suspense fallback={<SectionSkeleton />}>
              <HeroSection />
            </Suspense>

            <Suspense fallback={<SectionSkeleton />}>
              <AboutSection />
            </Suspense>

            <Suspense fallback={<SectionSkeleton />}>
              <FeaturesSection />
            </Suspense>

            <Suspense fallback={<SectionSkeleton />}>
              <FooterSection />
            </Suspense>
          </>
        )}
      </main>
    </div>
  );
};

export default OptimizedLayout;
