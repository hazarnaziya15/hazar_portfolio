import Header from './components/Header';
import Hero from './components/Hero';
import ClientLogos from './components/ClientLogos';
import Services from './components/Services';
import Process from './components/Process';
import About from './components/About';
import Portfolio from './components/Portfolio';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import ScrollProgress from './components/ScrollProgress';
import BackToTop from './components/BackToTop';
import LoadingScreen from './components/LoadingScreen';
import StructuredData from './components/StructuredData';

export default function Home() {
  return (
    <>
      <StructuredData />
      <LoadingScreen />
      <main className="min-h-screen">
        <ScrollProgress />
        <Header />
        <Hero />
        <ClientLogos />
        <Services />
        <Process />
        <About />
        <Portfolio />
        <Testimonials />
        <FAQ />
        <Contact />
        <Newsletter />
        <Footer />
        <BackToTop />
      </main>
    </>
  );
}
