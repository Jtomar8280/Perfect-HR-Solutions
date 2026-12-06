import { useEffect } from 'react';
import HeroSection from '../components/home/HeroSection';
import HighlightsStrip from '../components/home/HighlightsStrip';
import AboutPreviewSection from '../components/home/AboutPreviewSection';
import ServicesPreviewSection from '../components/home/ServicesPreviewSection';
import WhoWeServeSection from '../components/home/WhoWeServeSection';
import CorporateSolutionsSection from '../components/home/CorporateSolutionsSection';
import SuccessStoriesPreviewSection from '../components/home/SuccessStoriesPreviewSection';
import FinalCtaSection from '../components/home/FinalCtaSection';

export default function Home() {
  useEffect(() => {
    document.title =
      'PERFECT HR SOLUTION | Training, Development & HR Recruiting Firm';
  }, []);

  return (
    <>
      <HeroSection />
      <HighlightsStrip />
      <AboutPreviewSection />
      <ServicesPreviewSection />
      <WhoWeServeSection />
      <CorporateSolutionsSection />
      <SuccessStoriesPreviewSection />
      <FinalCtaSection />
    </>
  );
}
