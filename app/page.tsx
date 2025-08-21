import Navbar from './components/navbar';
import HeroSection from './components/hero-section';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <HeroSection />
      
      {/* Additional sections can be added here */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">About CICT</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              The College of ICT is dedicated to providing world-class education in technology and innovation.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
