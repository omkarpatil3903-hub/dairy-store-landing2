import React, { useRef, useState, useEffect } from "react";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import { FaStar, FaTimes } from "react-icons/fa";

// Swiper JS Imports
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/autoplay";
import { Pagination, Autoplay } from "swiper/modules";

// Component Imports
import TestimonialCard from "./TestimonialsCard";
import { useStore } from "../store/useStore";
import { actionType } from "../store/actions";

export default function Testimonials() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { state } = useStore();
  const testimonialsData = state?.testimonials?.items || [];
  const swiperRef = useRef(null);

  // Re-run Swiper update when data changes
  useEffect(() => {
    if (swiperRef.current) {
      swiperRef.current.update();
    }
  }, [testimonialsData]);

  const updateSlideHeights = () => {
    setTimeout(() => {
      if (!swiperRef.current || !swiperRef.current.slides) return;
      const slides = swiperRef.current.slides;
      for (let i = 0; i < slides.length; i++) {
        slides[i].style.height = "auto";
      }
      let maxHeight = 0;
      for (let i = 0; i < slides.length; i++) {
        if (slides[i].offsetHeight > maxHeight) {
          maxHeight = slides[i].offsetHeight;
        }
      }
      for (let i = 0; i < slides.length; i++) {
        slides[i].style.height = `${maxHeight}px`;
      }
    }, 100);
  };

  return (
    <section id="testimonials" className="py-20 md:py-24 bg-stone-50">
      <style>{`
        /* Customize Swiper default pagination bullets */
        .swiper-pagination {
          position: relative;
          margin-top: 2rem;
        }
        .swiper-pagination-bullet {
          width: 10px;
          height: 10px;
          background-color: #d1d5db;
          opacity: 1;
          transition: all 0.3s ease;
        }
        .swiper-pagination-bullet-active {
          background-color: #16a34a;
          width: 30px;
          border-radius: 99px;
        }
      `}</style>

      <div className="container mx-auto px-6 lg:px-20">
        <div className="text-center mb-16">
          <h3 className="text-lg font-semibold text-green-600 mb-2 uppercase tracking-wider">
            Testimonials
          </h3>
          <span className="inline-block w-24 h-1 bg-amber-400 mb-4"></span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            What Our Happy Customers Say
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Real stories from families in Sangli who trust us for their daily
            dose of freshness.
          </p>
        </div>

        {testimonialsData.length > 0 ? (
          <Swiper
            modules={[Pagination, Autoplay]}
            breakpoints={{
              640: { slidesPerView: 1, spaceBetween: 20 },
              768: { slidesPerView: 2, spaceBetween: 30 },
              1024: { slidesPerView: 3, spaceBetween: 40 },
            }}
            loop={testimonialsData.length > 3}
            autoplay={{ delay: 3500, disableOnInteraction: false }}
            pagination={{ clickable: true, dynamicBullets: true }} // ✅ auto pagination
            className="mySwiper"
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            onInit={updateSlideHeights}
            onResize={updateSlideHeights}
          >
            {testimonialsData.map((testimonial) => (
              <SwiperSlide key={testimonial._id} className="h-auto py-5">
                <TestimonialCard
                  testimonial={testimonial}
                  onToggleExpand={updateSlideHeights}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        ) : (
          <p className="text-center text-gray-500">
            Be the first to share a story!
          </p>
        )}

        <div className="text-center mt-16">
          <button
            onClick={() => setIsModalOpen(true)}
            className="inline-block bg-green-600 text-white font-semibold py-3 px-8 rounded-full hover:bg-green-700 transition-colors duration-300 shadow-lg"
          >
            Share Your Story
          </button>
        </div>
      </div>

      <TestimonialModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </section>
  );
}

// --- TestimonialModal ---
function TestimonialModal({ isOpen, onClose }) {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { dispatch } = useStore();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (rating === 0) {
      alert("Please select a rating.");
      return;
    }
    setIsSubmitting(true);
    const formData = new FormData(e.target);
    const testimonialData = {
      author: formData.get("name"),
      location: formData.get("location"),
      quote: formData.get("quote"),
      rating: rating,
    };

    try {
      const res = await fetch(
        "http://localhost:5001/api/content/testimonials/add",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(testimonialData),
        }
      );

      if (!res.ok) throw new Error("Server responded with an error");

      const newTestimonial = await res.json();
      dispatch({ type: actionType.ADD_TESTIMONIALS, payload: newTestimonial });
      onClose();
    } catch (error) {
      console.error("Error submitting testimonial:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white w-full max-w-md rounded-2xl shadow-xl p-6 relative"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
              aria-label="Close modal"
            >
              <FaTimes size={20} />
            </button>
            <h3 className="text-2xl font-bold mb-6 text-gray-800 text-center">
              Share Your Story
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  required
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                />
                <input
                  type="text"
                  name="location"
                  placeholder="Your Location"
                  required
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                />
              </div>
              <textarea
                name="quote"
                placeholder="Your story..."
                rows={4}
                required
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
              ></textarea>
              <div className="text-center">
                <p className="font-semibold text-gray-700 mb-2">Your Rating</p>
                <div className="flex justify-center text-3xl">
                  {[...Array(5)].map((_, i) => {
                    const starValue = i + 1;
                    return (
                      <FaStar
                        key={i}
                        className="cursor-pointer transition-colors"
                        color={
                          starValue <= (hoverRating || rating)
                            ? "#FBBF24"
                            : "#E5E7EB"
                        }
                        onMouseEnter={() => setHoverRating(starValue)}
                        onMouseLeave={() => setHoverRating(0)}
                        onClick={() => setRating(starValue)}
                      />
                    );
                  })}
                </div>
              </div>
              <div className="flex gap-4 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full py-3 bg-gray-100 text-gray-700 font-semibold rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors disabled:bg-green-400"
                >
                  {isSubmitting ? "Submitting..." : "Submit Story"}
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
