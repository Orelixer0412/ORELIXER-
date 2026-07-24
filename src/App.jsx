import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import Products from "./components/Products";
import Features from "./components/Features";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import Testimonials from "./components/Testimonials";
import Manufacturing from "./components/Manufacturing";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Stats />
      <Products />
      <Features />
      <Manufacturing />
      <Testimonials />
      <CTA />
      <Footer />
    </>
  );
}

export default App;