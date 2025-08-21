'use client';

import { CldImage } from 'next-cloudinary';

const HeroSection = () => {
  return (
    <section 
      className="relative min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: "url('https://res.cloudinary.com/ddnxfpziq/image/upload/v1755714110/bg_rpx8td.webp')"
      }}
    >
      
      <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col lg:flex-row items-center  gap-12">
          {/* Left side - Text content */}
          <div className="w-full lg:w-full max-w-3xl text-left">
            <h1 
              className="text-5xl md:text-7xl lg:text-8xl font-bold text-accent mb-6"
              style={{ fontFamily: 'Blockletter, sans-serif' }}
            >
              CICT PORTAL STUDENT WALFARE
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-2xl font-sans text-black/70">
              Welcome to the College of ICT's digital hub. Explore cutting-edge technology, 
              innovative programs, and transform your future with us.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-accent hover:bg-accent-hover text-white font-semibold py-3 px-8 rounded-lg transition-colors duration-200">
                Get Started
              </button>
              <button className="border-2 border-white text-white hover:bg-white hover:text-gray-900 font-semibold py-3 px-8 rounded-lg transition-all duration-200">
                Learn More
              </button>
            </div>
          </div>
          
          {/* Right side - Large CICT logo */}
       
        </div>
      </div>
    </section>
  );
};

export default HeroSection;