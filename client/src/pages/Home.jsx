import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Services from "../components/Services";
import WhyChoose from "../components/WhyChoose";
import About from "../components/About";
import Counter from "../components/Counter";
import Gallery from "../components/Gallery";
import Testimonials from "../components/Testimonials";
import CTA from "../components/CTA";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Services />
      <WhyChoose />
      <About />
      <Counter />
      <Gallery />
      <Testimonials />
      <CTA />
      <Footer />
    </>
  );
}

export default Home;