import Hero from './Hero';
import Services from './Services';
import About from './About';
import Fleet from './Fleet';
import Footer from './Footer';

export default function Landing() {
  return (
    <>
      <main className="flex-grow">
        <Hero />
        <Services />
        <About />
        <Fleet />
      </main>
      <Footer />
    </>
  );
}
