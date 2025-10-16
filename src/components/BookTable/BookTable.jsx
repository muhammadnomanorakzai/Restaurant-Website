import React, { useState, useEffect, useRef } from "react";
import "./BookTable.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUser,
  faEnvelope,
  faPhone,
  faCalendarDays,
  faClock,
  faUsers,
  faUtensils,
  faCheckCircle,
  faStar,
  faMapMarkerAlt,
} from "@fortawesome/free-solid-svg-icons";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Header from "../Header/Header";
import Footer from "../Footer/Footer";

// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

export default function BookTable() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: "2",
    specialRequests: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  // Refs for animations
  const componentRef = useRef(null);
  const titleRef = useRef(null);
  const iconRef = useRef(null);
  const featuresRef = useRef([]);
  const contactInfoRef = useRef(null);
  const formRef = useRef(null);
  const formInputsRef = useRef([]);
  const successRef = useRef(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Form submission animation
    const formElements = formRef.current.querySelectorAll(
      "input, select, textarea, button"
    );
    gsap.to(formElements, {
      opacity: 0,
      y: -30,
      scale: 0.9,
      duration: 0.6,
      stagger: 0.1,
      ease: "power2.in",
      onComplete: () => {
        setIsSubmitted(true);
        // Success animation
        gsap.fromTo(
          successRef.current,
          {
            opacity: 0,
            scale: 0.5,
            y: 100,
            rotationY: 180,
          },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            rotationY: 0,
            duration: 1,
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
        y: 50,
        duration: 0.5,
        onComplete: () => {
          setIsSubmitted(false);
          setFormData({
            name: "",
            email: "",
            phone: "",
            date: "",
            time: "",
            guests: "2",
            specialRequests: "",
          });
          // Form reappear animation
          gsap.fromTo(
            formElements,
            {
              opacity: 0,
              y: 30,
              scale: 0.9,
            },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.8,
              stagger: 0.15,
              ease: "back.out(1.7)",
            }
          );
        },
      });
    }, 3000);
  };

  const features = [
    { icon: faStar, text: "Premium Dining Experience" },
    { icon: faUtensils, text: "Freshly Prepared Meals" },
    { icon: faMapMarkerAlt, text: "Convenient Location" },
    { icon: faCheckCircle, text: "Instant Confirmation" },
  ];

  const timeSlots = [
    "11:00",
    "11:30",
    "12:00",
    "12:30",
    "13:00",
    "13:30",
    "17:00",
    "17:30",
    "18:00",
    "18:30",
    "19:00",
    "19:30",
    "20:00",
    "20:30",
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

      // Icon animation
      sectionTL.fromTo(
        iconRef.current,
        {
          opacity: 0,
          scale: 0,
          rotation: -360,
          y: -50,
        },
        {
          opacity: 1,
          scale: 1,
          rotation: 0,
          y: 0,
          duration: 1,
          ease: "elastic.out(1, 0.8)",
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
        },
        "-=0.5"
      );

      // Features animation - fly in from left
      sectionTL.fromTo(
        featuresRef.current,
        {
          opacity: 0,
          x: -100,
          scale: 0.7,
          rotationY: 45,
        },
        {
          opacity: 1,
          x: 0,
          scale: 1,
          rotationY: 0,
          duration: 1,
          stagger: 0.2,
          ease: "power3.out",
        },
        "-=0.8"
      );

      // Contact info animation
      sectionTL.fromTo(
        contactInfoRef.current,
        {
          opacity: 0,
          y: 50,
          scale: 0.8,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          ease: "back.out(1.7)",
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

      // Form inputs staggered animation
      sectionTL.fromTo(
        formInputsRef.current,
        {
          opacity: 0,
          y: 30,
          scale: 0.8,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: "back.out(1.7)",
        },
        "-=0.5"
      );

      // Continuous animations
      // Floating features
      featuresRef.current.forEach((feature, index) => {
        gsap.to(feature, {
          y: -8,
          duration: 2 + index * 0.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: index * 0.3,
        });
      });

      // Pulse animation for contact info
      gsap.to(contactInfoRef.current, {
        y: -5,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // Hover animations for features
      featuresRef.current.forEach((feature) => {
        const iconContainer = feature.querySelector(".w-12");
        const icon = feature.querySelector(".text-lg");

        feature.addEventListener("mouseenter", () => {
          gsap.to(feature, {
            y: -5,
            scale: 1.02,
            backgroundColor: "rgba(249, 115, 22, 0.05)",
            duration: 0.3,
            ease: "power2.out",
          });
          gsap.to(iconContainer, {
            backgroundColor: "#f97316",
            scale: 1.1,
            duration: 0.3,
            ease: "power2.out",
          });
          gsap.to(icon, {
            color: "#ffffff",
            rotation: 360,
            duration: 0.6,
            ease: "back.out(1.7)",
          });
        });

        feature.addEventListener("mouseleave", () => {
          gsap.to(feature, {
            y: 0,
            scale: 1,
            backgroundColor: "transparent",
            duration: 0.3,
            ease: "power2.out",
          });
          gsap.to(iconContainer, {
            backgroundColor: "#ffedd5",
            scale: 1,
            duration: 0.3,
            ease: "power2.out",
          });
          gsap.to(icon, {
            color: "#f97316",
            rotation: 0,
            duration: 0.4,
            ease: "power2.out",
          });
        });
      });

      // Form input focus animations
      formInputsRef.current.forEach((input) => {
        input.addEventListener("focus", () => {
          gsap.to(input, {
            boxShadow:
              "0 0 0 3px rgba(249, 115, 22, 0.1), 0 10px 25px rgba(0,0,0,0.05)",
            y: -2,
            duration: 0.3,
            ease: "power2.out",
          });
        });

        input.addEventListener("blur", () => {
          gsap.to(input, {
            boxShadow: "none",
            y: 0,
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

      // Select dropdown animation
      const selectElements = formRef.current?.querySelectorAll("select");
      selectElements?.forEach((select) => {
        select.addEventListener("focus", () => {
          gsap.to(select, {
            boxShadow: "0 0 0 3px rgba(249, 115, 22, 0.1)",
            duration: 0.3,
            ease: "power2.out",
          });
        });

        select.addEventListener("blur", () => {
          gsap.to(select, {
            boxShadow: "none",
            duration: 0.3,
            ease: "power2.out",
          });
        });
      });
    }, componentRef);

    return () => ctx.revert();
  }, []);

  const addToFeaturesRef = (el) => {
    if (el && !featuresRef.current.includes(el)) {
      featuresRef.current.push(el);
    }
  };

  const addToFormInputsRef = (el) => {
    if (el && !formInputsRef.current.includes(el)) {
      formInputsRef.current.push(el);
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
        <div className="absolute top-1/3 right-20 w-16 h-16 bg-yellow-300 rounded-full opacity-15 bg-decoration"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Header Section */}
          <div className="text-center mb-16">
            <div className="flex justify-center mb-6">
              <div
                ref={iconRef}
                className="bg-orange-500 text-white p-3 rounded-2xl shadow-lg transform-style-3d"
                style={{ willChange: "transform" }}>
                <FontAwesomeIcon icon={faUtensils} className="text-2xl" />
              </div>
            </div>
            <h2
              ref={titleRef}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 mb-6 leading-tight transform-style-3d">
              Reserve Your{" "}
              <span className="text-orange-500">Perfect Table</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 table-space">
            {/* Left Side - Features */}
            <div className="lg:col-span-1 space-y-8">
              <div className="bg-white rounded-3xl shadow-xl p-8 transform-style-3d">
                <h3 className="text-2xl font-bold text-gray-800 mb-6">
                  Why Choose Us?
                </h3>
                <div className="space-y-4">
                  {features.map((feature, index) => (
                    <div
                      key={index}
                      ref={addToFeaturesRef}
                      className="flex items-center gap-4 p-3 rounded-2xl hover:bg-orange-50 transition-colors duration-300 transform-style-3d"
                      style={{ willChange: "transform" }}>
                      <div className="w-12 h-12 bg-orange-100 rounded-2xl flex items-center justify-center">
                        <FontAwesomeIcon
                          icon={feature.icon}
                          className="text-orange-500 text-lg"
                        />
                      </div>
                      <span className="font-semibold text-gray-700">
                        {feature.text}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Contact Info */}
              <div
                ref={contactInfoRef}
                className="bg-gradient-to-r from-orange-500 to-amber-500 rounded-3xl shadow-xl p-8 text-white transform-style-3d"
                style={{ willChange: "transform" }}>
                <h3 className="text-2xl font-bold mb-6">Need Help?</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <FontAwesomeIcon icon={faPhone} className="text-xl" />
                    <div>
                      <p className="font-semibold">+92 3285609765</p>
                      <p className="text-orange-100 text-sm">Call us anytime</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <FontAwesomeIcon icon={faEnvelope} className="text-xl" />
                    <div>
                      <p className="font-semibold">mnomancoder@gmail.com</p>
                      <p className="text-orange-100 text-sm">Email support</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side - Booking Form */}
            <div className="lg:col-span-2">
              <div
                ref={formRef}
                className="bg-white rounded-3xl shadow-2xl p-8 lg:p-12 transform-style-3d"
                style={{ willChange: "transform" }}>
                {isSubmitted ? (
                  <div
                    ref={successRef}
                    className="text-center py-12 transform-style-3d"
                    style={{ willChange: "transform" }}>
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <FontAwesomeIcon
                        icon={faCheckCircle}
                        className="text-green-500 text-4xl"
                      />
                    </div>
                    <h3 className="text-3xl font-bold text-gray-800 mb-4">
                      Booking Confirmed!
                    </h3>
                    <p className="text-gray-600 text-lg mb-8">
                      Thank you for your reservation. We've sent a confirmation
                      to your email.
                    </p>
                    <div className="bg-green-50 rounded-2xl p-6 max-w-md mx-auto">
                      <p className="text-green-800 font-semibold">
                        We look forward to serving you at Gourmet Haven!
                      </p>
                    </div>
                  </div>
                ) : (
                  <>
                    <h3 className="text-3xl font-bold text-gray-800 mb-2">
                      Reservation Details
                    </h3>
                    <p className="text-gray-600 mb-8">
                      Fill in your details to secure your table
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
                              ref={addToFormInputsRef}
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
                              ref={addToFormInputsRef}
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

                        {/* Phone */}
                        <div className="space-y-2">
                          <label className="block text-sm font-semibold text-gray-700">
                            Phone Number
                          </label>
                          <div className="relative">
                            <FontAwesomeIcon
                              icon={faPhone}
                              className="absolute left-4 top-4 text-orange-500"
                            />
                            <input
                              ref={addToFormInputsRef}
                              type="tel"
                              name="phone"
                              value={formData.phone}
                              onChange={handleChange}
                              required
                              placeholder="+1 (555) 000-0000"
                              className="w-full border-2 border-gray-200 rounded-2xl pl-12 pr-4 py-4 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100 transition-all duration-300 transform-style-3d"
                              style={{ willChange: "transform" }}
                            />
                          </div>
                        </div>

                        {/* Guests */}
                        <div className="space-y-2">
                          <label className="block text-sm font-semibold text-gray-700">
                            Number of Guests
                          </label>
                          <div className="relative">
                            <FontAwesomeIcon
                              icon={faUsers}
                              className="absolute left-4 top-4 text-orange-500"
                            />
                            <select
                              ref={addToFormInputsRef}
                              name="guests"
                              value={formData.guests}
                              onChange={handleChange}
                              required
                              className="w-full border-2 border-gray-200 rounded-2xl pl-12 pr-4 py-4 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100 appearance-none transition-all duration-300 transform-style-3d"
                              style={{ willChange: "transform" }}>
                              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                                <option key={num} value={num}>
                                  {num} {num === 1 ? "Person" : "People"}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>

                        {/* Date */}
                        <div className="space-y-2">
                          <label className="block text-sm font-semibold text-gray-700">
                            Date
                          </label>
                          <div className="relative">
                            <FontAwesomeIcon
                              icon={faCalendarDays}
                              className="absolute left-4 top-4 text-orange-500"
                            />
                            <input
                              ref={addToFormInputsRef}
                              type="date"
                              name="date"
                              value={formData.date}
                              onChange={handleChange}
                              required
                              min={new Date().toISOString().split("T")[0]}
                              className="w-full border-2 border-gray-200 rounded-2xl pl-12 pr-4 py-4 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100 transition-all duration-300 transform-style-3d"
                              style={{ willChange: "transform" }}
                            />
                          </div>
                        </div>

                        {/* Time */}
                        <div className="space-y-2">
                          <label className="block text-sm font-semibold text-gray-700">
                            Time
                          </label>
                          <div className="relative">
                            <FontAwesomeIcon
                              icon={faClock}
                              className="absolute left-4 top-4 text-orange-500"
                            />
                            <select
                              ref={addToFormInputsRef}
                              name="time"
                              value={formData.time}
                              onChange={handleChange}
                              required
                              className="w-full border-2 border-gray-200 rounded-2xl pl-12 pr-4 py-4 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100 appearance-none transition-all duration-300 transform-style-3d"
                              style={{ willChange: "transform" }}>
                              <option value="">Select time</option>
                              {timeSlots.map((slot) => (
                                <option key={slot} value={slot}>
                                  {slot}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>
                      </div>

                      {/* Special Requests */}
                      <div className="space-y-2">
                        <label className="block text-sm font-semibold text-gray-700">
                          Special Requests (Optional)
                        </label>
                        <textarea
                          ref={addToFormInputsRef}
                          name="specialRequests"
                          value={formData.specialRequests}
                          onChange={handleChange}
                          placeholder="Any special requirements or celebrations?"
                          rows="4"
                          className="w-full border-2 border-gray-200 rounded-2xl px-4 py-4 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100 transition-all duration-300 resize-none transform-style-3d"
                          style={{ willChange: "transform" }}
                        />
                      </div>

                      {/* Submit Button */}
                      <button
                        type="submit"
                        className="w-full cursor-pointer bg-orange-500 hover:bg-orange-600 text-white font-bold py-5 rounded-2xl text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl mt-6 transform-style-3d"
                        style={{ willChange: "transform" }}>
                        Confirm Reservation
                      </button>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
