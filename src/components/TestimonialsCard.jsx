import { useState, useEffect } from "react";
import { FaStar } from "react-icons/fa";

const TRUNCATE_LIMIT = 150;

// The card now accepts a new prop: onToggleExpand
export default function TestimonialCard({ testimonial, onToggleExpand }) {
  const [isExpanded, setIsExpanded] = useState(false);

  const needsTruncation = testimonial?.quote?.length > TRUNCATE_LIMIT;

  // This `useEffect` hook will call the parent's function
  // AFTER the card's expanded state has changed.
  useEffect(() => {
    if (onToggleExpand) {
      onToggleExpand();
    }
  }, [isExpanded, onToggleExpand]);

  const toggleIsExpanded = (e) => {
    e.stopPropagation();
    setIsExpanded(!isExpanded);
  };

  const initial = testimonial.author
    ? testimonial.author.charAt(0).toUpperCase()
    : "?";

  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-8 flex flex-col h-full shadow-sm hover:shadow-lg transition-shadow duration-300">
      <div className="flex mb-4">
        {[...Array(testimonial.rating)].map((_, i) => (
          <FaStar key={i} className="w-5 h-5 text-yellow-400" />
        ))}
      </div>

      <p className="text-gray-600 mb-4 italic flex-grow">
        "
        {!needsTruncation ? (
          testimonial.quote
        ) : isExpanded ? (
          <>
            {testimonial.quote}
            <span
              onClick={toggleIsExpanded}
              className="text-green-600 font-semibold cursor-pointer hover:text-green-800 transition-colors duration-200 ml-1"
            >
              {" "}
              Read Less
            </span>
          </>
        ) : (
          <>
            {`${testimonial.quote.substring(0, TRUNCATE_LIMIT)}...`}
            <span
              onClick={toggleIsExpanded}
              className="text-green-600 font-semibold cursor-pointer hover:text-green-800 transition-colors duration-200 ml-1"
            >
              {" "}
              Read More
            </span>
          </>
        )}
        "
      </p>

      <div className="flex items-center mt-auto w-full pt-6 border-t border-gray-200">
        {/* <img
          src={testimonial.avatar}
          alt={testimonial.name}
          className="w-14 h-14 rounded-full object-cover mr-4 border-2 border-green-200"
        /> */}
        <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center mr-4 flex-shrink-0">
          <span className="text-2xl font-bold text-green-700">{initial}</span>
        </div>
        <div>
          <h4 className="font-bold text-gray-800 text-lg">
            {testimonial.author}
          </h4>
          <p className="text-gray-500 text-sm">{testimonial.location}</p>
        </div>
      </div>
    </div>
  );
}
