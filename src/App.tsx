import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MissionSection } from './components/MissionSection';
import { ScheduleSection } from './components/ScheduleSection';
import { FaqSection } from './components/FaqSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F7F5F0] text-[#15131C] selection:bg-[#E5B240] selection:text-[#15131C]">
        <Navbar />

        <main>
          <HeroSection />
          <MissionSection />
          <ScheduleSection />
          <FaqSection />
          <FinalCtaSection />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
