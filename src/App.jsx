import { useEffect } from 'react';
import ComparisonSection from './components/ComparisonSection.jsx';
import ContactSection from './components/ContactSection.jsx';
import DailyStorySection from './components/DailyStorySection.jsx';
import FAQSection from './components/FAQSection.jsx';
import Footer from './components/Footer.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import HowItWorksSection from './components/HowItWorksSection.jsx';
import IndustriesSection from './components/IndustriesSection.jsx';
import PlansSection from './components/PlansSection.jsx';
import ProductsSection from './components/ProductsSection.jsx';
import Ticker from './components/Ticker.jsx';
import VideoSection from './components/VideoSection.jsx';
import AgentsSection from './components/AgentsSection.jsx';

function useRevealSections() {
  useEffect(() => {
    const elements = document.querySelectorAll('.rv');

    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('in'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('in');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12 },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
}

export default function App() {
  useRevealSections();

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Ticker />
        <VideoSection />
        <ProductsSection />
        <DailyStorySection />
        <AgentsSection />
        <ComparisonSection />
        <HowItWorksSection />
        <IndustriesSection />
        <PlansSection />
        <FAQSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
