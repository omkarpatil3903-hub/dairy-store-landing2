import {
  FiFacebook,
  FiTwitter,
  FiInstagram,
  FiFeather,
  FiShield,
  FiMapPin,
  FiHeart,
} from "react-icons/fi";

// Smooth scroll handler for navigation links
const handleLinkClick = (e, targetId) => {
  e.preventDefault();
  const targetElement = document.getElementById(targetId);
  if (targetElement) {
    targetElement.scrollIntoView({ behavior: "smooth" });
  }
};

const Footer = () => {
  const navLinks = [
    { text: "About", targetId: "about", type: "scroll" },
    { text: "Products", targetId: "products", type: "scroll" },
    { text: "FAQ", targetId: "faq", type: "scroll" },
    { text: "Contact", targetId: "contact", type: "scroll" },
    { text: "Admin", targetId: "http://localhost:5175", type: "route" },
  ];

  return (
    <footer
      id="footer"
      className="bg-blue-600 text-white relative overflow-hidden z-52 "
    >
      <div className="absolute -bottom-16 -left-16 w-72 h-72 rounded-full bg-white opacity-5"></div>
      <div className="absolute -top-16 -right-16 w-72 h-72 rounded-full bg-white opacity-5"></div>

      <div className="container mx-auto px-6 lg:px-20 py-16 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* --- Column 1: Brand Info --- */}
          {/* UPDATED: Added flex classes to center the content within this column */}
          <div className="flex flex-col items-center text-center">
            <h2 className="text-3xl font-bold tracking-wider mb-4">
              Sangli Milk
            </h2>
            <p className="text-blue-100 leading-relaxed max-w-xs">
              Delivering fresh, pure, and hygienic dairy products straight from
              local farms to your family's table.
            </p>
          </div>

          {/* --- Column 2: Quick Links --- */}
          {/* UPDATED: Added flex classes to center the content within this column */}
          <div className="flex flex-col items-center text-center">
            <h3 className="text-lg font-semibold uppercase tracking-wider mb-4">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.text}>
                  <a
                    href={
                      link.type === "scroll"
                        ? `#${link.targetId}`
                        : link.targetId
                    }
                    onClick={(e) => handleLinkClick(e, link.targetId)}
                    className="text-blue-100 hover:text-orange-300 transition-colors duration-300"
                  >
                    {link.text}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* --- Column 3: Contact Us --- */}
          {/* UPDATED: Added flex classes to center the content within this column */}
          <div className="flex flex-col items-center text-center">
            <h3 className="text-lg font-semibold uppercase tracking-wider mb-4">
              Contact Us
            </h3>
            <ul className="space-y-3 text-blue-100">
              <li>123 Dairy Lane, MIDC,</li>
              <li>Sangli, Maharashtra, 416416</li>
              <li className="pt-2">
                <a
                  href="tel:+919876543210"
                  className="hover:text-orange-300 transition-colors"
                >
                  +91 98765 43210
                </a>
              </li>
              <li>
                <a
                  href="mailto:contact@sanglimilk.com"
                  className="hover:text-orange-300 transition-colors"
                >
                  contact@sanglimilk.com
                </a>
              </li>
            </ul>
          </div>

          {/* --- Column 4: Our Promise --- */}
          {/* UPDATED: Added flex classes to center the content within this column */}
          <div className="flex flex-col items-center text-center">
            <h3 className="text-lg font-semibold uppercase tracking-wider mb-4">
              Our Promise
            </h3>
            <ul className="space-y-3 text-blue-100">
              <li className="flex items-center">
                <FiFeather className="w-5 h-5 mr-3 text-orange-300" /> Farm
                Fresh Daily
              </li>
              <li className="flex items-center">
                <FiShield className="w-5 h-5 mr-3 text-orange-300" /> Pure &
                Hygienic
              </li>
              <li className="flex items-center">
                <FiMapPin className="w-5 h-5 mr-3 text-orange-300" /> Locally
                Sourced
              </li>
              <li className="flex items-center">
                <FiHeart className="w-5 h-5 mr-3 text-orange-300" /> Family
                Trusted
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* --- Bottom Bar --- */}
      <div className="bg-blue-700 relative z-51">
        <div className="container mx-auto px-6 lg:px-20 py-6 flex flex-col sm:flex-row justify-between items-center text-center sm:text-left">
          <p className="text-sm text-blue-200 mb-4 sm:mb-0">
            © {new Date().getFullYear()} Sangli Milk. All Rights Reserved.
          </p>
          <div className="flex space-x-5">
            <a
              href="#"
              className="text-blue-200 hover:text-white transition-colors"
            >
              <FiFacebook className="w-6 h-6" />
            </a>
            <a
              href="#"
              className="text-blue-200 hover:text-white transition-colors"
            >
              <FiTwitter className="w-6 h-6" />
            </a>
            <a
              href="#"
              className="text-blue-200 hover:text-white transition-colors"
            >
              <FiInstagram className="w-6 h-6" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
