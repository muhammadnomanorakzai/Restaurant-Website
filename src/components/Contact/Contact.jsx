import React, { useState, useEffect, useRef } from "react";
import "./Contact.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faLocationDot,
  faEnvelope,
  faPhone,
  faClock,
  faUser,
  faComment,
  faPaperPlane,
  faCheckCircle,
  faStar,
  faAward,
  faUsers,
} from "@fortawesome/free-solid-svg-icons";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Footer from "../Footer/Footer";
import Header from "../Header/Header";

// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Refs for animations
  const componentRef = useRef(null);
  const titleRef = useRef(null);
  const contactCardsRef = useRef([]);
  const formRef = useRef(null);
  const mapRef = useRef(null);
  const actionCardsRef = useRef([]);
  const statsRef = useRef(null);
  const successRef = useRef(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Form submission animation
    const formElements = formRef.current.querySelectorAll(
      "input, textarea, button"
    );
    gsap.to(formElements, {
      opacity: 0,
      y: -20,
      duration: 0.5,
      stagger: 0.1,
      onComplete: () => {
        setIsSubmitted(true);
        // Success animation
        gsap.fromTo(
          successRef.current,
          {
            opacity: 0,
            scale: 0.8,
            y: 50,
          },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.8,
            ease: "back.out(1.7)",
          }
        );
      },
    });

    setTimeout(() => {
      // Reset animation
      gsap.to(successRef.current, {
        opacity: 0,
        scale: 0.8,
        duration: 0.5,
        onComplete: () => {
          setIsSubmitted(false);
          setFormData({ name: "", email: "", message: "" });
          // Form reappear animation
          gsap.fromTo(
            formElements,
            {
              opacity: 0,
              y: 20,
            },
            {
              opacity: 1,
              y: 0,
              duration: 0.6,
              stagger: 0.1,
              ease: "power2.out",
            }
          );
        },
      });
    }, 3000);
  };

  const contactInfo = [
    {
      icon: faLocationDot,
      title: "Our Location",
      details: "123 Food Street, Sadar, peshawar, Pakistan",
      description: "Visit us for an amazing dining experience",
      color: "text-red-500",
      bgColor: "bg-red-50",
    },
    {
      icon: faPhone,
      title: "Phone Number",
      details: "+92 3285609765",
      description: "Call us for reservations & inquiries",
      color: "text-green-500",
      bgColor: "bg-green-50",
    },
    {
      icon: faEnvelope,
      title: "Email Address",
      details: "mnomancoder@gmial.com",
      description: "Send us an email anytime",
      color: "text-blue-500",
      bgColor: "bg-blue-50",
    },
    {
      icon: faClock,
      title: "Opening Hours",
      details: "Mon - Sun: 10:00 AM - 11:00 PM",
      description: "We're here to serve you daily",
      color: "text-purple-500",
      bgColor: "bg-purple-50",
    },
  ];

  const stats = [
    { number: "50K+", label: "Happy Customers" },
    { number: "4.9", label: "Average Rating" },
    { number: "15+", label: "Awards Won" },
    { number: "8+", label: "Years Experience" },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Master timeline for section
      const sectionTL = gsap.timeline({
        scrollTrigger: {
          trigger: componentRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse",
        },
      });

      // Background decorations animation
      gsap.fromTo(
        ".bg-decoration",
        {
          scale: 0,
          opacity: 0,
          rotation: 180,
        },
        {
          scale: 1,
          opacity: 0.2,
          rotation: 0,
          duration: 1.5,
          stagger: 0.3,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: componentRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Title animation
      sectionTL.fromTo(
        titleRef.current,
        {
          opacity: 0,
          y: 100,
          scale: 0.8,
          rotationX: 45,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          rotationX: 0,
          duration: 1.2,
          ease: "back.out(1.7)",
        }
      );

      // Contact cards animation - fly in from left
      sectionTL.fromTo(
        contactCardsRef.current,
        {
          opacity: 0,
          x: -100,
          scale: 0.8,
          rotationY: 45,
        },
        {
          opacity: 1,
          x: 0,
          scale: 1,
          rotationY: 0,
          duration: 1,
          stagger: 0.15,
          ease: "power3.out",
        },
        "-=0.8"
      );

      // Stats section animation
      sectionTL.fromTo(
        statsRef.current,
        {
          opacity: 0,
          y: 50,
          scale: 0.7,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          ease: "elastic.out(1, 0.8)",
        },
        "-=0.5"
      );

      // Form animation - fly in from right
      sectionTL.fromTo(
        formRef.current,
        {
          opacity: 0,
          x: 100,
          scale: 0.9,
          rotationY: -45,
        },
        {
          opacity: 1,
          x: 0,
          scale: 1,
          rotationY: 0,
          duration: 1.2,
          ease: "power3.out",
        },
        "-=0.8"
      );

      // Map section animation
      gsap.fromTo(
        mapRef.current,
        {
          opacity: 0,
          y: 100,
          scale: 0.8,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: mapRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Action cards animation
      gsap.fromTo(
        actionCardsRef.current,
        {
          opacity: 0,
          y: 80,
          scale: 0.7,
          rotationX: 45,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          rotationX: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: actionCardsRef.current[0],
            start: "top 90%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Continuous animations
      // Floating contact cards
      contactCardsRef.current.forEach((card, index) => {
        gsap.to(card, {
          y: -10,
          duration: 2 + index * 0.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: index * 0.3,
        });
      });

      // Floating action cards
      actionCardsRef.current.forEach((card, index) => {
        gsap.to(card, {
          y: -8,
          duration: 2.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: index * 0.4,
        });
      });

      // Stats counter animation
      gsap.fromTo(
        ".stat-number",
        {
          textContent: 0,
        },
        {
          textContent: (i) => {
            const values = [50, 4.9, 15, 8];
            return values[i];
          },
          duration: 2,
          stagger: 0.3,
          ease: "power2.out",
          snap: { textContent: 0.1 },
          scrollTrigger: {
            trigger: statsRef.current,
            start: "top 90%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Hover animations for contact cards
      contactCardsRef.current.forEach((card, index) => {
        const iconContainer = card.querySelector(".p-4");
        const icon = card.querySelector(".text-xl");

        card.addEventListener("mouseenter", () => {
          gsap.to(card, {
            y: -15,
            scale: 1.02,
            duration: 0.3,
            ease: "power2.out",
          });
          gsap.to(iconContainer, {
            scale: 1.2,
            rotation: 360,
            duration: 0.6,
            ease: "back.out(1.7)",
          });
          gsap.to(icon, {
            scale: 1.3,
            duration: 0.3,
            ease: "power2.out",
          });
        });

        card.addEventListener("mouseleave", () => {
          gsap.to(card, {
            y: 0,
            scale: 1,
            duration: 0.3,
            ease: "power2.out",
          });
          gsap.to(iconContainer, {
            scale: 1,
            rotation: 0,
            duration: 0.4,
            ease: "power2.out",
          });
          gsap.to(icon, {
            scale: 1,
            duration: 0.3,
            ease: "power2.out",
          });
        });
      });

      // Hover animations for action cards
      actionCardsRef.current.forEach((card) => {
        const icon = card.querySelector(".text-3xl");

        card.addEventListener("mouseenter", () => {
          gsap.to(card, {
            y: -12,
            scale: 1.05,
            duration: 0.3,
            ease: "power2.out",
          });
          gsap.to(icon, {
            scale: 1.2,
            rotation: 360,
            duration: 0.6,
            ease: "back.out(1.7)",
          });
        });

        card.addEventListener("mouseleave", () => {
          gsap.to(card, {
            y: 0,
            scale: 1,
            duration: 0.3,
            ease: "power2.out",
          });
          gsap.to(icon, {
            scale: 1,
            rotation: 0,
            duration: 0.4,
            ease: "power2.out",
          });
        });
      });

      // Form input focus animations
      const formInputs = formRef.current?.querySelectorAll("input, textarea");
      formInputs?.forEach((input) => {
        input.addEventListener("focus", () => {
          gsap.to(input, {
            boxShadow: "0 0 0 3px rgba(249, 115, 22, 0.1)",
            duration: 0.3,
            ease: "power2.out",
          });
        });

        input.addEventListener("blur", () => {
          gsap.to(input, {
            boxShadow: "none",
            duration: 0.3,
            ease: "power2.out",
          });
        });
      });

      // Submit button hover animation
      const submitButton = formRef.current?.querySelector(
        'button[type="submit"]'
      );
      if (submitButton) {
        submitButton.addEventListener("mouseenter", () => {
          gsap.to(submitButton, {
            scale: 1.05,
            y: -3,
            boxShadow: "0 20px 40px rgba(249, 115, 22, 0.4)",
            duration: 0.3,
            ease: "power2.out",
          });
        });

        submitButton.addEventListener("mouseleave", () => {
          gsap.to(submitButton, {
            scale: 1,
            y: 0,
            boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
            duration: 0.3,
            ease: "power2.out",
          });
        });
      }
    }, componentRef);

    return () => ctx.revert();
  }, []);

  const addToContactCardsRef = (el) => {
    if (el && !contactCardsRef.current.includes(el)) {
      contactCardsRef.current.push(el);
    }
  };

  const addToActionCardsRef = (el) => {
    if (el && !actionCardsRef.current.includes(el)) {
      actionCardsRef.current.push(el);
    }
  };

  return (
    <>
      <Header />
      <section
        ref={componentRef}
        className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 py-12 px-6 lg:px-16 relative overflow-hidden">
        {/* Background Decorations */}
        <div className="absolute top-10 left-10 w-20 h-20 bg-orange-200 rounded-full opacity-20 bg-decoration"></div>
        <div className="absolute bottom-10 right-10 w-32 h-32 bg-amber-200 rounded-full opacity-20 bg-decoration"></div>
        <div className="absolute top-1/3 right-1/4 w-16 h-16 bg-yellow-300 rounded-full opacity-15 bg-decoration"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Header Section */}
          <div className="text-center mb-16">
            <div className="flex justify-center mb-6">
              {/* Optional: Add an animated icon here */}
            </div>
            <h2
              ref={titleRef}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 mb-6 leading-tight transform-style-3d">
              Get in <span className="text-orange-500">Touch</span> With Us
            </h2>
          </div>

          <div className="contact-sec grid grid-cols-1 lg:grid-cols-3 gap-12 mb-16">
            {/* Left Side - Contact Information */}
            <div className="lg:col-span-1 space-y-6">
              {contactInfo.map((info, index) => (
                <div
                  key={index}
                  ref={addToContactCardsRef}
                  className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 group hover:-translate-y-1 transform-style-3d"
                  style={{ willChange: "transform" }}>
                  <div className="flex items-start gap-4">
                    <div
                      className={`p-4 rounded-2xl ${info.bgColor} group-hover:scale-110 transition-transform duration-300`}>
                      <FontAwesomeIcon
                        icon={info.icon}
                        className={`text-xl ${info.color}`}
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-gray-800 mb-2">
                        {info.title}
                      </h3>
                      <p className="text-gray-700 font-semibold mb-1">
                        {info.details}
                      </p>
                      <p className="text-gray-500 text-sm">
                        {info.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}

              {/* Stats Section */}
              <div
                ref={statsRef}
                className="bg-gradient-to-r from-orange-500 to-amber-500 rounded-2xl shadow-xl p-6 text-white transform-style-3d"
                style={{ willChange: "transform" }}>
                <h3 className="text-xl font-bold mb-4 text-center">
                  Why Choose Us?
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {stats.map((stat, index) => (
                    <div key={index} className="text-center">
                      <p className="text-2xl font-bold mb-1 stat-number">
                        {stat.number}
                      </p>
                      <p className="text-orange-100 text-xs">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Side - Contact Form */}
            <div className="lg:col-span-2">
              <div
                ref={formRef}
                className="bg-white rounded-3xl shadow-2xl p-8 lg:p-12 transform-style-3d"
                style={{ willChange: "transform" }}>
                {isSubmitted ? (
                  <div
                    ref={successRef}
                    className="text-center py-12 transform-style-3d">
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <FontAwesomeIcon
                        icon={faCheckCircle}
                        className="text-green-500 text-4xl"
                      />
                    </div>
                    <h3 className="text-3xl font-bold text-gray-800 mb-4">
                      Message Sent!
                    </h3>
                    <p className="text-gray-600 text-lg mb-8">
                      Thank you for contacting us. We'll get back to you within
                      24 hours.
                    </p>
                    <div className="bg-green-50 rounded-2xl p-6 max-w-md mx-auto">
                      <p className="text-green-800 font-semibold">
                        We appreciate your message and look forward to assisting
                        you!
                      </p>
                    </div>
                  </div>
                ) : (
                  <>
                    <h3 className="text-3xl font-bold text-gray-800 mb-2">
                      Send Us a Message
                    </h3>
                    <p className="text-gray-600 mb-8">
                      Fill out the form below and we'll respond as soon as
                      possible.
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Name */}
                        <div className="space-y-2">
                          <label className="block text-sm font-semibold text-gray-700">
                            Full Name
                          </label>
                          <div className="relative">
                            <FontAwesomeIcon
                              icon={faUser}
                              className="absolute left-4 top-4 text-orange-500"
                            />
                            <input
                              type="text"
                              name="name"
                              value={formData.name}
                              onChange={handleChange}
                              required
                              placeholder="Enter your full name"
                              className="w-full border-2 border-gray-200 rounded-2xl pl-12 pr-4 py-4 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100 transition-all duration-300 transform-style-3d"
                              style={{ willChange: "transform" }}
                            />
                          </div>
                        </div>

                        {/* Email */}
                        <div className="space-y-2">
                          <label className="block text-sm font-semibold text-gray-700">
                            Email Address
                          </label>
                          <div className="relative">
                            <FontAwesomeIcon
                              icon={faEnvelope}
                              className="absolute left-4 top-4 text-orange-500"
                            />
                            <input
                              type="email"
                              name="email"
                              value={formData.email}
                              onChange={handleChange}
                              required
                              placeholder="your@email.com"
                              className="w-full border-2 border-gray-200 rounded-2xl pl-12 pr-4 py-4 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100 transition-all duration-300 transform-style-3d"
                              style={{ willChange: "transform" }}
                            />
                          </div>
                        </div>
                      </div>

                      {/* Message */}
                      <div className="space-y-2">
                        <label className="block text-sm font-semibold text-gray-700">
                          Your Message
                        </label>
                        <div className="relative">
                          <FontAwesomeIcon
                            icon={faComment}
                            className="absolute left-4 top-4 text-orange-500"
                          />
                          <textarea
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            required
                            rows="6"
                            placeholder="Tell us how we can help you..."
                            className="w-full border-2 border-gray-200 rounded-2xl pl-12 pr-4 py-4 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100 transition-all duration-300 resize-none transform-style-3d"
                            style={{ willChange: "transform" }}
                          />
                        </div>
                      </div>

                      {/* Submit Button */}
                      <button
                        type="submit"
                        className="w-full cursor-pointer bg-orange-500 hover:bg-orange-600 text-white font-bold py-5 rounded-2xl text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl mt-6 flex items-center justify-center gap-3 transform-style-3d"
                        style={{ willChange: "transform" }}>
                        <FontAwesomeIcon icon={faPaperPlane} />
                        Send Message
                      </button>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Map Section */}
          <div
            ref={mapRef}
            className="bg-white contact-sec rounded-3xl shadow-2xl overflow-hidden transform-style-3d"
            style={{ willChange: "transform" }}>
            <div className="p-8 border-b border-gray-200">
              <h3 className="text-2xl font-bold text-gray-800 mb-2">
                Find Us Here
              </h3>
              <p className="text-gray-600">
                Visit our restaurant for an unforgettable dining experience
              </p>
            </div>
            <iframe
              title="Google Map"
              className="w-full h-96"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3224.8624574766943!2d71.54008271549938!3d34.0021349803712!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38d927651c01fb2d%3A0xaa3f54e1c4f965a9!2sSadar%20Road%2C%20Peshawar%2C%20Khyber%20Pakhtunkhwa%2C%20Pakistan!5e0!3m2!1sen!2s!4v1712312312312"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          {/* Quick Actions */}
          <div className="contact-sec grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <div
              ref={addToActionCardsRef}
              className="bg-white rounded-2xl shadow-lg p-6 text-center hover:shadow-xl transition-all duration-300 transform-style-3d"
              style={{ willChange: "transform" }}>
              <FontAwesomeIcon
                icon={faAward}
                className="text-orange-500 text-3xl mb-4"
              />
              <h4 className="text-lg font-bold text-gray-800 mb-2">
                Premium Quality
              </h4>
              <p className="text-gray-600">
                Award-winning dishes prepared with love
              </p>
            </div>
            <div
              ref={addToActionCardsRef}
              className="bg-white rounded-2xl shadow-lg p-6 text-center hover:shadow-xl transition-all duration-300 transform-style-3d"
              style={{ willChange: "transform" }}>
              <FontAwesomeIcon
                icon={faUsers}
                className="text-orange-500 text-3xl mb-4"
              />
              <h4 className="text-lg font-bold text-gray-800 mb-2">
                Friendly Staff
              </h4>
              <p className="text-gray-600">
                Our team is here to make your day better
              </p>
            </div>
            <div
              ref={addToActionCardsRef}
              className="bg-white rounded-2xl shadow-lg p-6 text-center hover:shadow-xl transition-all duration-300 transform-style-3d"
              style={{ willChange: "transform" }}>
              <FontAwesomeIcon
                icon={faStar}
                className="text-orange-500 text-3xl mb-4"
              />
              <h4 className="text-lg font-bold text-gray-800 mb-2">
                5-Star Service
              </h4>
              <p className="text-gray-600">
                Exceptional service from start to finish
              </p>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
