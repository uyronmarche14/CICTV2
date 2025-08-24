'use client';

import HeroSection from '@/app/sections/hero-section';
import AboutSection from '@/app/sections/about-section';
import FeaturesSection from '@/app/sections/features-section';
import FooterSection from '@/app/components/footer';
interface SinglePageLayoutProps {
  children?: React.ReactNode;
}
import Galaxy from "@/app/components/bg_universer"
import Sidebar from '@/app/components/sideNavigation';



const SinglePageLayout = ({ children }: SinglePageLayoutProps) => {
  return (
    <div className="min-h-screen">
        <div style={{ 
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0
      }}>
        <Galaxy 
          mouseRepulsion={false}
          mouseInteraction={false}
          density={0.5}
          glowIntensity={0.3}
          saturation={0}
          disableAnimation={false}
          speed={0.5}
        />
      </div>
      <Sidebar />

      <main>
        <HeroSection />
       
      </main>
    </div>
  );
};

export default SinglePageLayout;