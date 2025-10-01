import AboutUs from "./components/AboutUs.jsx";
import BackToTop from "./components/BackToTop.jsx";
import Contact from "./components/Contact.jsx";
import Faq from "./components/Faq.jsx";
import Footer from "./components/Footer.jsx";
import HeroHeader from "./components/HeroHeader.jsx";
import Products from "./components/Products.jsx";
import Testimonials from "./components/Testimonials.jsx";

/**
 * The main App component that ties everything together.
 */
export default function App() {
  return (
    <div className="bg-gray-100 font-sans">
      <HeroHeader />
      <AboutUs />
      <Products></Products>
      <BackToTop />
      <Testimonials />
      <Contact></Contact>
      <Faq />
      <Footer />
    </div>
  );
}
