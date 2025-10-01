import { FiShoppingBag } from "react-icons/fi";
import { FaCheck } from "react-icons/fa";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";

// Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { useStore } from "../store/useStore";

export default function Products() {
  const { state } = useStore();
  const products = state?.products || [];
  const SERVER_URL = "http://localhost:5001/";

  return (
    <section
      id="products"
      className="py-20 md:py-24 bg-stone-100 overflow-hidden"
    >
      <style>{`
            .products-pagination {
                position: relative;
                bottom: auto !important;
            }
            .products-pagination .swiper-pagination-bullet {
                width: 10px;
                height: 10px;
                background-color: #d1d5db;
                opacity: 1;
                transition: all 0.3s ease;
            }
            .products-pagination .swiper-pagination-bullet-active {
                background-color: #f59e0b;
                width: 30px;
                border-radius: 99px;
            }
        `}</style>

      {/* Centered container for the header text */}
      <div className="max-w-7xl mx-auto px-6 lg:px-20 text-center mb-16">
        <h3 className="text-lg font-semibold text-green-600 mb-2 uppercase tracking-wider">
          Products
        </h3>
        <span className="inline-block w-20 h-1 bg-amber-400 mb-2"></span>

        <h2 className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight">
          Our <span className="text-green-600">Farm-Fresh</span> Selection
        </h2>
        <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
          Wholesome, natural, and full of flavor—straight from our local Sangli
          farms to your table.
        </p>
      </div>

      <div className="max-w-screen-xl mx-auto px-4">
        <Swiper
          modules={[Autoplay, Pagination, Navigation]}
          loop={products.length > 4}
          autoplay={{ delay: 3500, disableOnInteraction: false }}
          pagination={{ el: ".products-pagination", clickable: true }}
          breakpoints={{
            320: { slidesPerView: 1, spaceBetween: 20 },
            640: { slidesPerView: 2, spaceBetween: 20 },
            1024: { slidesPerView: 3, spaceBetween: 30 },
            1280: { slidesPerView: 4, spaceBetween: 30 },
          }}
        >
          {products.map((product) => {
            return (
              <SwiperSlide key={product._id} className="h-auto py-10">
                <div
                  className="group bg-white p-6 border border-gray-100 rounded-2xl shadow-sm 
                                   flex flex-col hover:shadow-lg hover:-translate-y-2 
                                   transition-all duration-300 h-full"
                >
                  <div className="relative h-48 flex items-center justify-center mb-6 bg-gradient-to-br from-stone-100 to-stone-200 rounded-xl overflow-hidden">
                    <img
                      src={
                        product.images && product.images.length > 0
                          ? `${SERVER_URL}${product.images[0]}`
                          : "https://placehold.co/600x400/EEE/31343C?text=No+Image"
                      }
                      alt={product.name}
                      className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>

                  <div className="flex flex-col flex-grow text-left">
                    <h4
                      className="text-lg font-semibold text-gray-800 mb-1 truncate"
                      title={product.name}
                    >
                      {product.name}
                    </h4>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                      {product.description}
                    </p>

                    <div className="mt-auto flex justify-start items-center">
                      <button
                        className="flex items-center justify-center font-semibold py-2 px-4 rounded-full shadow-md 
                                     bg-green-600 text-white hover:bg-green-700 hover:scale-105
                                     transition-all duration-300 transform-gpu"
                        aria-label={`View ${product.name}`}
                      >
                        <FiShoppingBag className="mr-2 w-5 h-5" /> Add
                      </button>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>

        <div className="products-pagination flex justify-center mt-8"></div>
      </div>
    </section>
  );
}
