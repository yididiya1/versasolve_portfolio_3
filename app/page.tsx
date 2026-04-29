import Header from '@/components/Header';
import Hero from '@/components/Hero';
import LogoStrip from '@/components/LogoStrip';
import WhoWeWorkWith from '@/components/WhoWeWorkWith';
import Services from '@/components/Services';
import HowWeWork from '@/components/HowWeWork';
import Results from '@/components/Results';
import Team from '@/components/Team';
import Testimonials from '@/components/Testimonials';
import FAQ from '@/components/FAQ';
import FinalCTA from '@/components/FinalCTA';
import Footer from '@/components/Footer';

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <LogoStrip />
        <WhoWeWorkWith />
        <Services />
        <HowWeWork />
        <Results />
        <Team />
        <Testimonials />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
