import React, { useState } from "react";
// To use icons, first install react-icons: npm install react-icons
import { FiPlus, FiMinus } from "react-icons/fi";
import { useStore } from "../store/useStore";

const FaqItem = ({ item, index, openIndex, setOpenIndex }) => {
  const isOpen = index === openIndex;

  const toggleOpen = () => {
    setOpenIndex(isOpen ? null : index);
  };

  return (
    <div className="border-b border-gray-200 py-6">
      <button
        onClick={toggleOpen}
        className="w-full flex justify-between items-center text-left"
      >
        <h3 className="text-lg font-semibold text-gray-800">{item.question}</h3>
        <div className="w-8 h-8 flex items-center justify-center flex-shrink-0">
          {isOpen ? (
            <FiMinus className="w-6 h-6 text-green-600" />
          ) : (
            <FiPlus className="w-6 h-6 text-gray-500" />
          )}
        </div>
      </button>
      <div
        className={`overflow-hidden transition-all duration-500 ease-in-out ${
          isOpen ? "max-h-screen pt-4" : "max-h-0"
        }`}
      >
        <p className="text-gray-600 leading-relaxed">{item.answer}</p>
      </div>
    </div>
  );
};

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(null);
  const { state } = useStore();
  const faq = state?.faq?.items || [];

  return (
    <section id="faq" className="py-20 md:py-24 bg-gray-50">
      <div className="container mx-auto px-6 lg:px-20">
        {/* --- Section Header --- */}
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <h3 className="text-lg font-semibold text-green-600 mb- uppercase tracking-wider">
            Quick Answers
          </h3>
          <span className="inline-block w-40 h-1 bg-amber-400 mb-"></span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-600">
            Find answers to common questions about our products, delivery, and
            quality commitment.
          </p>
        </div>

        {/* --- FAQ Accordion --- */}
        <div className="max-w-3xl mx-auto">
          {faq.map((item, index) => (
            <FaqItem
              key={index}
              item={item}
              index={index}
              openIndex={openIndex}
              setOpenIndex={setOpenIndex}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
