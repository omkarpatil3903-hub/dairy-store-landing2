import React from "react";
// --- NEW: Import icons from the 'react-icons' library ---
import * as FaIcons from "react-icons/fa";
import { useStore } from "../store/useStore";

// The image path is kept as it was in your original code.
const aboutUsImg =
  "https://img.freepik.com/premium-vector/cow-dairy-products_81894-3614.jpg?w=826";

export default function AboutUs() {
  const { state } = useStore();

  const aboutData = state?.aboutData || {
    subtitle: "About Us",
    title: "Our Story",
    description: "Default description here.",
    journey: [],
  };

  return (
    <section id="about" className="py-20 md:py-24 bg-stone-50 overflow-hidden">
      {/* Adding Keyframe animation for the floating effect */}
      <style>{`
        @keyframes float {
          0% { transform: translate(0, 0px); }
          50% { transform: translate(0, 10px); }
          100% { transform: translate(0, -0px); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-float-delay {
          animation: float 6s ease-in-out infinite;
          animation-delay: 3s;
        }
      `}</style>

      <div className="container mx-auto px-6 lg:px-20">
        {/* --- Top Section: Image and Introduction --- */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-12 items-center">
          {/* Left Column: Image Composition */}
          <div className="relative flex justify-center items-center">
            <div className="absolute w-4/5 h-4/5 bg-green-100 rounded-3xl transform -rotate-6 animate-float-delay"></div>
            <div className="absolute top-0 left-0 w-24 h-24 bg-amber-200 rounded-full transform -translate-x-1/2 -translate-y-1/2 animate-float"></div>
            <img
              src={aboutUsImg}
              alt="A glass of fresh milk in a farm setting"
              className="relative w-full max-w-md object-cover rounded-2xl shadow-xl z-10"
            />
          </div>

          {/* Right Column: Text Content */}
          <div>
            <div className="text-center lg:text-left">
              <h3 className="text-lg font-semibold text-green-600 mb-2 uppercase tracking-wider">
                {aboutData.subtitle}
              </h3>
              <span className="inline-block w-22 h-1 bg-amber-400 mb-2"></span>
              {/* <h3 className="text-lg font-semibold text-gray-500 mb-2 uppercase tracking-wider">
                {aboutData.title}
              </h3> */}
            </div>

            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6 leading-tight text-center lg:text-left">
              {aboutData.title}
            </h2>

            <p className="text-gray-600 mb-8 leading-relaxed">
              {aboutData.description}
            </p>

            <div className="text-center lg:text-left">
              <a
                href="#products"
                className="inline-block bg-green-600 text-white font-semibold py-3 px-8 rounded-full hover:bg-green-700 transition-colors duration-300 shadow-lg hover:shadow-green-200 transform hover:-translate-y-1"
              >
                Explore Our Products
              </a>
            </div>
          </div>
        </div>

        {/* --- Bottom Section: Feature Cards --- */}
        <div className="mt-24">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-8">
            {aboutData?.journey?.map((item) => {
              const Icon = FaIcons[item.icon] || FaIcons.FaSeedling; // fallback if icon missing
              return (
                <div
                  key={item._id}
                  className="group bg-white p-8 border border-gray-200 rounded-xl shadow-sm text-center flex flex-col items-center hover:shadow-lg hover:-translate-y-2 transition-all duration-300"
                >
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6 transition-colors duration-300 group-hover:bg-green-200">
                    <Icon className="w-10 h-10 text-green-700 transition-transform duration-300 group-hover:scale-110" />
                  </div>
                  <h4 className="text-xl font-semibold text-gray-800 mb-3">
                    {item.title}
                  </h4>
                  <p className="text-gray-600 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
