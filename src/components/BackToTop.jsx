import { useState, useEffect } from "react";
import { FaArrowUp } from "react-icons/fa";

export default function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      // Show button when user scrolls past 300px
      setIsVisible(window.scrollY > 300);
    };

    window.addEventListener("scroll", toggleVisibility);
    // Clean up the event listener on component unmount
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    isVisible && (
      <button
        onClick={scrollToTop}
        // ACCESSIBILITY: Added an aria-label for screen readers
        aria-label="Scroll to top"
        // THEME: Updated colors and hover effects to match the landing page theme
        className="fixed bottom-8 right-8 bg-orange-500 text-white 
                   p-4 rounded-full shadow-xl 
                   transition-all duration-300 ease-in-out 
                   hover:bg-orange-600 hover:-translate-y-1 transform z-50"
      >
        <FaArrowUp className="w-5 h-5" />
      </button>
    )
  );
}
