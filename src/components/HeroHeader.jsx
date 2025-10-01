import { useState } from "react";
import { useStore } from "../store/useStore";
import { FiMenu, FiX } from "react-icons/fi";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion"; // ✅ Animations

// --- Local Assets ---
import splashImage from "../assets/img.png";
// import prodImg from "../assets/heroImg.png";

// --- Navigation Links ---
const navLinks = [
  { text: "ABOUT", targetId: "about" },
  { text: "PRODUCTS", targetId: "products" },
  { text: "TESTIMONIALS", targetId: "testimonials" },
  { text: "CONTACT", targetId: "contact" },
  { text: "FAQ", targetId: "faq" },
];

// --- Smooth Scroll ---
const handleLinkClick = (e, targetId) => {
  e.preventDefault();
  const targetElement = document.getElementById(targetId);
  if (targetElement) {
    targetElement.scrollIntoView({ behavior: "smooth" });
  }
};

// --- UI Components ---
const Logo = () => (
  <motion.h1
    initial={{ opacity: 0, x: -30 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.6 }}
    className="text-4xl font-bold text-white tracking-wider"
  >
    Sangli Milk
  </motion.h1>
);

const NavigationLinks = ({ isOpen, onLinkClick }) => (
  <motion.nav
    initial={{ opacity: 0, x: -10 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.5 }}
    className={`${isOpen ? "block" : "hidden"} md:block`}
  >
    <ul className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-8 lg:space-x-12 bg-blue-700 md:bg-transparent p-6 md:p-0 rounded-lg md:rounded-none absolute md:static top-24 left-4 right-4 md:top-auto md:left-auto md:right-auto w-auto">
      {navLinks.map((link, i) => (
        <motion.li
          key={link.text}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
        >
          <a
            href={`#${link.targetId}`}
            onClick={(e) => {
              handleLinkClick(e, link.targetId);
              if (onLinkClick) onLinkClick();
            }}
            className="relative text-white font-medium py-2 transition-colors duration-300 
                       after:absolute after:bg-orange-400 after:h-0.5 after:w-0 after:bottom-0 after:left-0 
                       after:transition-all after:duration-300 hover:after:w-full"
          >
            {link.text}
          </a>
        </motion.li>
      ))}
    </ul>
  </motion.nav>
);

const CallToAction = ({ title, subtitle }) => (
  <motion.div
    className="flex-1 text-center md:text-left z-10 px-4 md:px-16 lg:px-24"
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8 }}
  >
    <h2 className="text-5xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6 drop-shadow-md">
      {/* Fresh & Healthy Dairy, <br />
      Straight from Our Farms */}
      {title}
    </h2>
    <motion.p
      className="text-lg text-blue-100 max-w-md mx-auto md:mx-0 mb-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.3 }}
    >
      {/* Discover dairy that’s pure, hygienic, and full of natural goodness—because
      your family deserves the best. */}
      {subtitle}
    </motion.p>

    <motion.a
      href="#about"
      onClick={(e) => handleLinkClick(e, "about")}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="inline-block bg-orange-500 text-white font-bold py-4 px-5 rounded-full 
                 shadow-lg transition-all duration-300 ease-in-out"
    >
      Know More
    </motion.a>
  </motion.div>
);

const HeroImage = ({ prodImg }) => (
  <motion.div
    className="flex-1 mt-10 md:mt-0 z-10 flex justify-center items-center"
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.8 }}
  >
    <img
      src={prodImg || null}
      alt="Fresh dairy products"
      className="w-full max-w-sm md:max-w-md lg:max-w-lg object-contain rounded-4xl"
    />
  </motion.div>
);

// --- Main ---
export default function HeroHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { state } = useStore();
  const heroData = state.heroData;

  return (
    <section
      id="home"
      className="relative bg-blue-600 min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* --- Header --- */}
      <motion.header
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="absolute top-0 left-0 right-0 z-30 p-4"
      >
        <div className="container mx-auto flex justify-between items-center py-4 px-4 md:px-16 lg:px-24">
          <Logo />
          <div className="hidden md:flex items-center space-x-8 lg:space-x-12">
            <NavigationLinks
              isOpen={true}
              onLinkClick={() => setIsMenuOpen(false)}
            />
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white focus:outline-none"
              aria-label={isMenuOpen ? "Close Menu" : "Open Menu"}
            >
              {isMenuOpen ? (
                <FiX className="w-8 h-8" />
              ) : (
                <FiMenu className="w-8 h-8" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu with Animation */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="md:hidden"
            >
              <NavigationLinks
                isOpen={isMenuOpen}
                onLinkClick={() => setIsMenuOpen(false)}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* --- Hero Background --- */}
      <div
        className="absolute top-0 left-0 w-full h-full bg-cover bg-center opacity-10"
        style={{ backgroundImage: `url(${splashImage})` }}
      ></div>
      <motion.div
        className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-white opacity-10"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.6 }}
      ></motion.div>
      <motion.div
        className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-white opacity-10"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      ></motion.div>

      {/* --- Hero Content --- */}
      <div className="container mx-auto px-6 py-24 md:py-32">
        <div className="flex flex-col md:flex-row items-center justify-between gap-10">
          <CallToAction
            title={heroData?.title || "Fresh & Healthy Dairy"}
            subtitle={heroData?.subtitle || "Discover natural goodness..."}
          />
          <HeroImage prodImg={`http://localhost:5001/${heroData?.imageUrl}`} />
          {/* <HeroImage prodImg={heroData?.imageUrl || ""} /> */}
        </div>
      </div>

      <div
        className="absolute bottom-0 left-0 w-full h-32 md:h-55 bg-repeat bg-contain bg-bottom"
        style={{ backgroundImage: `url(${splashImage})` }}
      ></div>
    </section>
  );
}
