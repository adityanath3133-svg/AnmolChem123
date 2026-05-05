import { SEO } from './components/SEO';
import { ScrollToTop } from './components/ScrollToTop';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Features } from './components/Features';
import { Courses } from './components/Courses';
import { Results } from './components/Results';
import { Testimonials } from './components/Testimonials';
import { CallToAction } from './components/CallToAction';
import { FAQ } from './components/FAQ';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0F172A]">
      <SEO />
      <ScrollToTop />
      <Hero />
      <About />
      <Features />
      <Courses />
      <Results />
      <Testimonials />
      <CallToAction />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  );
}
