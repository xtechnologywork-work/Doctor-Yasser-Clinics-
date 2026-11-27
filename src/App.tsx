import { MotionConfig } from 'framer-motion';
import { useLang } from './i18n/LanguageContext';
import { useReveal } from './hooks/useReveal';
import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { Trust } from './components/Trust';
import { About } from './components/About';
import { Specialties } from './components/Specialties';
import { Experience } from './components/Experience';
import { Reviews } from './components/Reviews';
import { Booking } from './components/Booking';
import { Location } from './components/Location';
import { Faq } from './components/Faq';
import { Footer } from './components/Footer';
import { MobileBar } from './components/MobileBar';
import { TourModal } from './components/TourModal';

export default function App() {
  const { lang } = useLang();
  useReveal([lang]);
  return (
    <MotionConfig reducedMotion="user">
      <Nav />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Trust />
        <About />
        <Specialties />
        <Experience />
        <Reviews />
        <Booking />
        <Location />
        <Faq />
      </main>
      <Footer />
      <MobileBar />
      <TourModal />
    </MotionConfig>
  );
}
