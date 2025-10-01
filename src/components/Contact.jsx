import axios from "axios";
import { useState } from "react";
import { useStore } from "../store/useStore";
// ✅ ACTION: Added FaCheckCircle and FaExclamationCircle for feedback messages
import {
  FiMapPin,
  FiPhone,
  FiMail,
  FiClock,
  FiLoader,
  FiCheckCircle,
  FiAlertCircle,
} from "react-icons/fi";

export default function Contact() {
  const { state } = useStore();
  // ✅ FIX: Ensure contact is always an object to prevent errors on initial render
  const contact = state?.contactData || {};
  const [status, setStatus] = useState({
    submitted: false,
    error: "",
    loading: false,
  });

  const validate = (queryData) => {
    if (!queryData.name.trim()) return "Please enter your name.";
    if (
      !queryData.phone.trim() ||
      !/^(?:\+91)?[6-9]\d{9}$/.test(queryData.phone)
    )
      return "Please enter a valid 10-digit mobile number.";
    if (!queryData.query.trim() || queryData.query.trim().length < 10)
      return "Message should be at least 10 characters long.";
    return "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const queryData = {
      name: formData.get("name"),
      phone: formData.get("phone"),
      query: formData.get("message"),
    };
    const err = validate(queryData);

    if (err) {
      setStatus({ submitted: false, error: err, loading: false });
      return;
    }

    setStatus({ submitted: false, error: "", loading: true });

    try {
      await axios.post(
        "http://localhost:5001/api/content/query/add",
        queryData
      );
      setStatus({ submitted: true, error: "", loading: false });
      e.target.reset();
    } catch {
      setStatus({
        submitted: false,
        error: "Failed to send message. Please try again later.",
        loading: false,
      });
    }
  };

  return (
    <section
      id="contact"
      className="py-20 md:py-24 bg-white relative overflow-hidden"
    >
      {/* --- ✅ UI ENHANCEMENT: Decorative background blob --- */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-1">
        <div className="w-[800px] h-[800px] bg-green-50 rounded-full blur-3xl opacity-40"></div>
      </div>

      <div className="container mx-auto px-6 lg:px-20 relative z-10">
        {/* --- Section Header --- */}
        <div className="text-center mb-16">
          <h3 className="text-lg font-semibold text-green-600 uppercase tracking-wider">
            {contact.title || "Contact Us"}
          </h3>
          <span className="inline-block w-32 h-1 bg-amber-400"></span>
          {/* --- ✅ UI ENHANCEMENT: Gradient text for the main heading --- */}
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 my-4 bg-clip-text text-transparent bg-gradient-to-r from-green-600 to-green-800">
            Get In Touch
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            {contact.subtitle ||
              "We'd love to hear from you! Reach out for any inquiries."}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 ">
          {/* --- Left Side: Contact Info --- */}
          <div className="bg-white/60 backdrop-blur-sm p-8 rounded-2xl border border-gray-200 shadow-sm">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">
              Contact Information
            </h3>
            <p className="text-gray-600 mb-8">{contact.subtitle}</p>
            <div className="space-y-4">
              {/* --- ✅ UI ENHANCEMENT: Added hover effect to info blocks --- */}
              {/* Phone */}
              <div className="flex items-start p-4 rounded-lg transition-colors hover:bg-green-50/50">
                <div className="flex-shrink-0 p-3 bg-green-100 rounded-full shadow-sm">
                  <FiPhone className="w-6 h-6 text-green-700" />
                </div>
                <div className="ml-4">
                  <h4 className="text-lg font-semibold text-gray-800">Phone</h4>
                  <p className="text-gray-600 mt-1">
                    <a
                      href={`tel:${contact.phone}`}
                      className="hover:text-green-600 transition-colors"
                    >
                      {contact.phone}
                    </a>
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start p-4 rounded-lg transition-colors hover:bg-green-50/50">
                <div className="flex-shrink-0 p-3 bg-green-100 rounded-full shadow-sm">
                  <FiMail className="w-6 h-6 text-green-700" />
                </div>
                <div className="ml-4">
                  <h4 className="text-lg font-semibold text-gray-800">Email</h4>
                  <p className="text-gray-600 mt-1">
                    <a
                      href={`mailto:${contact.email}`}
                      className="hover:text-green-600 transition-colors"
                    >
                      {contact.email}
                    </a>
                  </p>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start p-4 rounded-lg transition-colors hover:bg-green-50/50">
                <div className="flex-shrink-0 p-3 bg-green-100 rounded-full shadow-sm">
                  <FiMapPin className="w-6 h-6 text-green-700" />
                </div>
                <div className="ml-4">
                  <h4 className="text-lg font-semibold text-gray-800">
                    Address
                  </h4>
                  <p className="text-gray-600 mt-1">
                    {(contact?.address ?? "").split(",").map((part, i) => (
                      <span key={i}>
                        {part.trim()}
                        <br />
                      </span>
                    ))}
                  </p>
                </div>
              </div>

              {/* Business Hours */}
              <div className="flex items-start p-4 rounded-lg transition-colors hover:bg-green-50/50">
                <div className="flex-shrink-0 p-3 bg-green-100 rounded-full shadow-sm">
                  <FiClock className="w-6 h-6 text-green-700" />
                </div>
                <div className="ml-4">
                  <h4 className="text-lg font-semibold text-gray-800">
                    Business Hours
                  </h4>
                  <p className="text-gray-600 mt-1">
                    {contact.hours || "Mon - Sat: 9:00 AM - 7:00 PM"}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* --- Right Side: Contact Form --- */}
          <div className="bg-white/60 backdrop-blur-sm p-8 rounded-2xl border border-gray-200 relative shadow-sm">
            {/* Loading Overlay */}
            {status.loading && (
              <div className="absolute inset-0 bg-white/70 backdrop-blur-sm flex items-center justify-center rounded-2xl z-10">
                <FiLoader className="w-8 h-8 text-green-600 animate-spin" />
              </div>
            )}
            <h3 className="text-2xl font-bold text-gray-800 mb-6">
              Send Us a Message
            </h3>
            <form className="space-y-6" onSubmit={handleSubmit}>
              {/* --- ✅ UI ENHANCEMENT: Improved input field styling --- */}
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-300 focus:border-green-500 transition placeholder-gray-400"
                  placeholder="Priya Sharma"
                />
              </div>
              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-300 focus:border-green-500 transition placeholder-gray-400"
                  placeholder="+91 98765 43210"
                />
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-300 focus:border-green-500 transition placeholder-gray-400"
                  placeholder="I'd like to inquire about..."
                ></textarea>
              </div>

              {/* --- ✅ UI ENHANCEMENT: Improved feedback message area --- */}
              <div className="h-6 text-sm flex items-center justify-center gap-2">
                {status.error && (
                  <p className="text-red-600 font-medium flex items-center gap-2">
                    <FiAlertCircle /> {status.error}
                  </p>
                )}
                {status.submitted && (
                  <p className="text-green-600 font-medium flex items-center gap-2">
                    <FiCheckCircle /> Thank you! Your message has been sent.
                  </p>
                )}
              </div>

              <div>
                {/* --- ✅ UI ENHANCEMENT: Improved button styling and hover effect --- */}
                <button
                  type="submit"
                  disabled={status.loading}
                  className="w-full flex justify-center items-center gap-2 bg-gradient-to-br from-green-500 to-green-700 text-white font-semibold py-3 px-6 rounded-lg hover:shadow-lg hover:-translate-y-1 transition-all duration-300 shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:bg-green-400 disabled:cursor-not-allowed"
                >
                  {status.loading ? "Sending..." : "Send Message"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
