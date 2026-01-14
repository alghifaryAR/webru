import Hero from './components/Hero';
import TemplateShowcase from './components/TemplateShowcase';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';

export default function Home() {
  return (
    <>
      <Hero />
      <TemplateShowcase />
      <Features />
      <HowItWorks />
      <Pricing />
      <Testimonials />
    </>
  );
}
