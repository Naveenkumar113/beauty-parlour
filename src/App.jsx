import { useState } from 'react';
import AnnouncementBar from './components/AnnouncementBar';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import PackageEstimator from './components/PackageEstimator';
import Lookbook from './components/Lookbook';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import MobileBottomBar from './components/MobileBottomBar';

export default function App() {
  const [selectedServiceIds, setSelectedServiceIds] = useState([
    'hd-makeup',
    'saree-draping',
  ]);

  const handleToggleServiceId = (id) => {
    setSelectedServiceIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleResetServices = () => {
    setSelectedServiceIds([]);
  };

  return (
    <div className="min-h-screen bg-white text-[#1E293B] overflow-x-clip">
      <AnnouncementBar />
      <Navbar />

      <main>
        <Hero />

        <Services
          selectedServiceIds={selectedServiceIds}
          onToggleEstimateService={handleToggleServiceId}
        />

        <PackageEstimator
          selectedServiceIds={selectedServiceIds}
          onToggleServiceId={handleToggleServiceId}
          onResetServices={handleResetServices}
        />

        <Lookbook />

        <Testimonials />
      </main>

      <Footer />
      <MobileBottomBar />
    </div>
  );
}
