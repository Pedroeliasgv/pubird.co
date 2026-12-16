
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import SelectedWorksSection from "@/components/SelectedWorksSection";
import ShowreelSection from "@/components/ShowreelSection";
import AboutSection from "@/components/AboutSection";
import WhatWeDoSection from "@/components/WhatWeDoSection";
import PartnersSection from "@/components/PartnersSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="site-shell relative min-h-screen overflow-clip bg-[#050505] text-white">
      <Navbar />

      <main className="relative z-10">
        <HeroSection />
        <SelectedWorksSection />
        <ShowreelSection />
        <AboutSection />
        <WhatWeDoSection />
        <PartnersSection />
      </main>

      <Footer />
    </div>
  );
};

export default Index;
