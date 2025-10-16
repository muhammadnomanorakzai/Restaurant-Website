import React from "react";
import "./Footer.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPhone,
  faEnvelope,
  faMapMarkerAlt,
  faClock,
} from "@fortawesome/free-solid-svg-icons";
import {
  faFacebookF,
  faTwitter,
  faInstagram,
  faLinkedinIn,
} from "@fortawesome/free-brands-svg-icons";
import { NavLink } from "react-router-dom";

function Footer() {
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: "Quick Links",
      links: [
        { name: "Home", href: "#" },
        { name: "Menu", href: "#" },
        { name: "About Us", href: "#" },
        { name: "Gallery", href: "#" },
        { name: "Reservations", href: "#" },
        { name: "Contact", href: "#" },
      ],
    },
    {
      title: "Our Services",
      links: [
        { name: "Dine In", href: "#" },
        { name: "Takeaway", href: "#" },
        { name: "Delivery", href: "#" },
        { name: "Catering", href: "#" },
        { name: "Private Events", href: "#" },
        { name: "Gift Cards", href: "#" },
      ],
    },
  ];

  const contactInfo = [
    {
      icon: faMapMarkerAlt,
      text: "main sadar street No 420 oppsite Ali shah 007 ",
    },
    { icon: faPhone, text: "+92 3285609765" },
    { icon: faEnvelope, text: "muhammadnomanorakzai313.com" },
    { icon: faClock, text: "Mon - Sun: 11:00 AM - 10:00 PM" },
  ];

  const socialLinks = [
    { icon: faFacebookF, href: "#", color: "hover:bg-blue-600" },
    { icon: faTwitter, href: "#", color: "hover:bg-blue-400" },
    { icon: faInstagram, href: "#", color: "hover:bg-pink-600" },
    { icon: faLinkedinIn, href: "#", color: "hover:bg-blue-700" },
  ];

  return (
    <footer className="bg-gray-900 text-white mt-20">
      <div className="container mx-auto px-6 py-16 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          <div className="lg:col-span-1">
            <div className="flex items-center mb-8">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-orange-500 rounded-2xl flex items-center justify-center mr-3">
                  <span className="text-white text-2xl font-bold">G</span>
                </div>
                <div>
                  <h3 className="text-2xl pl-3 font-bold">Gourmet Haven</h3>
                  <p className="text-orange-400 pl-3 text-sm">
                    Fine Dining Experience
                  </p>
                </div>
              </div>
            </div>

            <p className="text-gray-300 mb-8 leading-relaxed">
              Experience culinary excellence with our carefully crafted dishes,
              prepared with the freshest ingredients and served with passion.
              Your perfect dining destination.
            </p>

            <div className="footer-social-link flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className={`w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center transition-all duration-300 transform hover:scale-110 ${social.color}`}>
                  <FontAwesomeIcon icon={social.icon} className="text-white" />
                </a>
              ))}
            </div>
          </div>

          {footerSections.map((section, index) => (
            <div key={index}>
              <h4 className="text-lg font-semibold mb-6 text-orange-400">
                {section.title}
              </h4>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a
                      href={link.href}
                      className="text-gray-300 hover:text-orange-400 transition-colors duration-300 flex items-center group">
                      <span className="w-2 h-2 bg-orange-500 rounded-full mr-7 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h4 className="text-lg font-semibold mb-6 text-orange-400">
              Contact Info
            </h4>
            <div className="space-y-4">
              {contactInfo.map((contact, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <FontAwesomeIcon
                    icon={contact.icon}
                    className="text-orange-400 mt-1 flex-shrink-0"
                  />
                  <span className="text-gray-300">{contact.text}</span>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <h5 className="text-lg font-semibold mb-4 text-orange-400">
                Newsletter
              </h5>
              <p className="text-gray-300 mb-4">
                Subscribe for updates and special offers.
              </p>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-4 py-3 bg-gray-800 border border-gray-700 rounded-l-lg focus:outline-none focus:border-orange-500 text-white"
                />
                <button className="bg-orange-500 hover:bg-orange-600 px-6 py-3 rounded-r-lg font-semibold transition-colors duration-300">
                  Join
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-800">
        <div className="container mx-auto px-6 py-8 lg:px-20">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm">
            <p className="text-gray-400 mb-4 md:mb-0">
              © {currentYear} Gourmet Haven. All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center space-x-6">
              <a
                href="#"
                className="text-gray-400 hover:text-orange-400 transition-colors duration-300">
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-orange-400 transition-colors duration-300">
                Terms of Service
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-orange-400 transition-colors duration-300">
                Cookie Policy
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-orange-400 transition-colors duration-300">
                Sitemap
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ===== Floating CTA Button ===== */}
      <NavLink to="/menu">
        <div className="fixed bottom-6 right-6 z-50">
          <div className="bg-orange-500 text-white px-5 py-4 rounded-2xl shadow-2xl flex items-center space-x-3 animate-pulse">
            <div className="flex-shrink-0">
              <div className="w-3 h-3 bg-white rounded-full animate-ping"></div>
            </div>
            <div>
              <p className="font-semibold text-sm cursor-pointer">Order Now!</p>
              <p className="text-xs opacity-90">Fast Delivery Available</p>
            </div>
            <button className="bg-white cursor-pointer text-orange-500 px-3 py-1 rounded-lg text-sm font-bold hover:bg-gray-100 transition-colors duration-300">
              Order
            </button>
          </div>
        </div>
      </NavLink>
    </footer>
  );
}

export default Footer;
