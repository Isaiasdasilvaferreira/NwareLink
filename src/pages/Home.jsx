import Navbar from '../components/Navbar';
import Hero from '../components/Hero/Hero';
import About from '../components/About/About';
import Services from '../components/Services/Services';
import Products from '../components/Products/Products';
import Differentials from '../components/Differentials/Differentials';
import Timeline from '../components/Timeline/Timeline';
import Stats from '../components/Stats/Stats';
import CTA from '../components/CTA/CTA';
import Footer from '../components/Footer/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Products />
        <Differentials />
        <Timeline />
        <Stats />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
