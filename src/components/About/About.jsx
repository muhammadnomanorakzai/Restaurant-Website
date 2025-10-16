import React, { useEffect, useRef } from "react";
import aboutImg from "../../assets/images/WhatsApp_Image_2025-10-09_at_11.45.12_AM-removebg-preview.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUtensils,
  faLeaf,
  faTruckFast,
  faHeart,
  faAward,
  faUsers,
  faStar,
  faCalendarAlt,
} from "@fortawesome/free-solid-svg-icons";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Header from "../Header/Header";
import Footer from "../Footer/Footer";

// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

function About() {
  const componentRef = useRef(null);
  const imageRef = useRef(null);
  const titleRef = useRef(null);
  const contentRefs = useRef([]);
  const statsRef = useRef([]);
  const featuresRef = useRef([]);
  const badgesRef = useRef([]);
  const buttonsRef = useRef(null);
  const signatureRef = useRef(null);

  const stats = [
    { number: "8+", label: "Years Experience", icon: faCalendarAlt },
    { number: "50K+", label: "Happy Customers", icon: faUsers },
    { number: "4.9", label: "Average Rating", icon: faStar },
    { number: "15+", label: "Awards Won", icon: faAward },
  ];

  const features = [
    {
      icon: faUtensils,
      title: "Delicious Food",
      description: "Crafted by expert chefs",
      color: "text-orange-500",
      bgColor: "bg-orange-50",
    },
    {
      icon: faLeaf,
      title: "Fresh Ingredients",
      description: "Locally sourced daily",
      color: "text-green-500",
      bgColor: "bg-green-50",
    },
    {
      icon: faTruckFast,
      title: "Fast Delivery",
      description: "Within 30 minutes",
      color: "text-blue-500",
      bgColor: "bg-blue-50",
    },
    {
      icon: faHeart,
      title: "Customer Love",
      description: "98% satisfaction rate",
      color: "text-pink-500",
      bgColor: "bg-pink-50",
    },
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
          opacity: 0.3,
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

      // Image animation with parallax
      sectionTL.fromTo(
        imageRef.current,
        {
          opacity: 0,
          x: -200,
          scale: 0.8,
          rotationY: 90,
        },
        {
          opacity: 1,
          x: 0,
          scale: 1,
          rotationY: 0,
          duration: 1.5,
          ease: "power3.out",
        }
      );

      // Badges animation
      sectionTL.fromTo(
        badgesRef.current,
        {
          opacity: 0,
          scale: 0,
          y: -50,
          rotation: -180,
        },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          rotation: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: "elastic.out(1, 0.8)",
        },
        "-=1"
      );

      // Title animation
      sectionTL.fromTo(
        titleRef.current,
        {
          opacity: 0,
          y: 100,
          scale: 0.9,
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
        "-=0.8"
      );

      // Content paragraphs animation
      sectionTL.fromTo(
        contentRefs.current,
        {
          opacity: 0,
          y: 50,
          x: 100,
          filter: "blur(10px)",
        },
        {
          opacity: 1,
          y: 0,
          x: 0,
          filter: "blur(0px)",
          duration: 0.8,
          stagger: 0.2,
          ease: "power3.out",
        },
        "-=0.5"
      );

      // Features animation
      sectionTL.fromTo(
        featuresRef.current,
        {
          opacity: 0,
          y: 80,
          scale: 0.7,
          rotationY: 45,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          rotationY: 0,
          duration: 1,
          stagger: 0.15,
          ease: "back.out(1.7)",
        },
        "-=0.3"
      );

      // Stats animation
      sectionTL.fromTo(
        statsRef.current,
        {
          opacity: 0,
          y: 60,
          scale: 0.5,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: "elastic.out(1, 0.8)",
        },
        "-=0.5"
      );

      // Buttons animation
      sectionTL.fromTo(
        buttonsRef.current?.children,
        {
          opacity: 0,
          y: 50,
          scale: 0.8,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          stagger: 0.2,
          ease: "back.out(1.7)",
        },
        "-=0.3"
      );

      // Signature animation
      sectionTL.fromTo(
        signatureRef.current,
        {
          opacity: 0,
          x: -100,
          scale: 0.8,
        },
        {
          opacity: 1,
          x: 0,
          scale: 1,
          duration: 0.8,
          ease: "power2.out",
        },
        "-=0.2"
      );

      // Continuous animations
      // Floating image effect
      gsap.to(imageRef.current, {
        y: -15,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // Pulse effect for badges
      badgesRef.current.forEach((badge, index) => {
        gsap.to(badge, {
          scale: 1.1,
          duration: 2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: index * 0.5,
        });
      });

      // Floating stats cards
      statsRef.current.forEach((stat, index) => {
        gsap.to(stat, {
          y: -8,
          duration: 2.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: index * 0.3,
        });
      });

      // Hover animations for features
      featuresRef.current.forEach((feature, index) => {
        const iconContainer = feature.querySelector(".p-4");
        const icon = feature.querySelector(".text-2xl");

        feature.addEventListener("mouseenter", () => {
          gsap.to(feature, {
            y: -10,
            scale: 1.02,
            duration: 0.3,
            ease: "power2.out",
          });
          gsap.to(iconContainer, {
            scale: 1.15,
            rotation: 360,
            duration: 0.6,
            ease: "back.out(1.7)",
          });
          gsap.to(icon, {
            scale: 1.2,
            duration: 0.3,
            ease: "power2.out",
          });
        });

        feature.addEventListener("mouseleave", () => {
          gsap.to(feature, {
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

      // Hover animations for stats
      statsRef.current.forEach((stat) => {
        const iconContainer = stat.querySelector(".w-12");
        const icon = stat.querySelector(".text-xl");
        const number = stat.querySelector(".text-3xl");

        stat.addEventListener("mouseenter", () => {
          gsap.to(stat, {
            y: -5,
            scale: 1.05,
            duration: 0.3,
            ease: "power2.out",
          });
          gsap.to(iconContainer, {
            backgroundColor: "#f97316",
            duration: 0.3,
            ease: "power2.out",
          });
          gsap.to(icon, {
            color: "#ffffff",
            rotation: 360,
            duration: 0.6,
            ease: "back.out(1.7)",
          });
          gsap.to(number, {
            scale: 1.2,
            color: "#f97316",
            duration: 0.3,
            ease: "power2.out",
          });
        });

        stat.addEventListener("mouseleave", () => {
          gsap.to(stat, {
            y: 0,
            scale: 1,
            duration: 0.3,
            ease: "power2.out",
          });
          gsap.to(iconContainer, {
            backgroundColor: "#ffedd5",
            duration: 0.3,
            ease: "power2.out",
          });
          gsap.to(icon, {
            color: "#f97316",
            rotation: 0,
            duration: 0.4,
            ease: "power2.out",
          });
          gsap.to(number, {
            scale: 1,
            color: "#1f2937",
            duration: 0.3,
            ease: "power2.out",
          });
        });
      });

      // Number counter animation for stats
      statsRef.current.forEach((stat, index) => {
        const numberElement = stat.querySelector(".text-3xl");
        const targetNumbers = [8, 50, 4.9, 15];

        gsap.fromTo(
          numberElement,
          {
            textContent: 0,
            scale: 0.5,
          },
          {
            textContent: targetNumbers[index],
            scale: 1,
            duration: 2,
            ease: "power2.out",
            snap: { textContent: 0.1 },
            scrollTrigger: {
              trigger: stat,
              start: "top 90%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });

      // Parallax scroll effect for image
      gsap.to(imageRef.current, {
        yPercent: -20,
        ease: "none",
        scrollTrigger: {
          trigger: imageRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }, componentRef);

    return () => ctx.revert();
  }, []);

  const addToContentRefs = (el) => {
    if (el && !contentRefs.current.includes(el)) {
      contentRefs.current.push(el);
    }
  };

  const addToStatsRefs = (el) => {
    if (el && !statsRef.current.includes(el)) {
      statsRef.current.push(el);
    }
  };

  const addToFeaturesRefs = (el) => {
    if (el && !featuresRef.current.includes(el)) {
      featuresRef.current.push(el);
    }
  };

  const addToBadgesRefs = (el) => {
    if (el && !badgesRef.current.includes(el)) {
      badgesRef.current.push(el);
    }
  };

  return (
    <>
      <Header />
      <section
        ref={componentRef}
        className="relative bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 py-20 px-6 lg:px-16 overflow-hidden">
        {/* Background Decorations */}
        <div className="absolute top-10 left-10 w-24 h-24 bg-orange-200 rounded-full opacity-20 bg-decoration"></div>
        <div className="absolute bottom-10 right-10 w-32 h-32 bg-amber-200 rounded-full opacity-20 bg-decoration"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-yellow-200 rounded-full opacity-30 bg-decoration"></div>
        <div className="absolute top-20 right-20 w-20 h-20 bg-orange-300 rounded-full opacity-15 bg-decoration"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            {/* Left Side - Image with Stats */}
            <div className="lg:w-1/2 relative">
              <div className="relative group">
                <img
                  ref={imageRef}
                  src={aboutImg}
                  alt="About Our Restaurant"
                  className="rounded-3xl shadow-2xl w-full h-[600px] object-cover transform-style-3d"
                  style={{ willChange: "transform" }}
                />

                {/* Floating Badges */}
                <div
                  ref={addToBadgesRefs}
                  className="absolute -top-4 -left-4 bg-orange-500 text-white px-6 py-3 rounded-2xl font-bold text-lg shadow-xl transform-style-3d"
                  style={{ willChange: "transform" }}>
                  Since 2015
                </div>

                <div
                  ref={addToBadgesRefs}
                  className="absolute -bottom-4 -right-4 bg-white rounded-2xl shadow-2xl p-6 text-center transform-style-3d"
                  style={{ willChange: "transform" }}>
                  <div className="flex items-center gap-2">
                    <FontAwesomeIcon
                      icon={faStar}
                      className="text-yellow-500 text-xl"
                    />
                    <div>
                      <p className="font-bold text-2xl text-gray-800">4.9/5</p>
                      <p className="text-sm text-gray-600">Customer Rating</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-6 mt-12">
                {stats.map((stat, index) => (
                  <div
                    key={index}
                    ref={addToStatsRefs}
                    className="bg-white rounded-2xl shadow-lg p-6 text-center group hover:shadow-xl transition-all duration-300 transform-style-3d"
                    style={{ willChange: "transform" }}>
                    <div className="flex justify-center mb-3">
                      <div className="w-12 h-12 bg-orange-100 rounded-2xl flex items-center justify-center group-hover:bg-orange-500 transition-colors duration-300">
                        <FontAwesomeIcon
                          icon={stat.icon}
                          className="text-orange-500 text-xl group-hover:text-white transition-colors duration-300"
                        />
                      </div>
                    </div>
                    <p className="text-3xl font-bold text-gray-800 mb-1">
                      {stat.number}
                    </p>
                    <p className="text-gray-600 text-sm">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Side - Content */}
            <div className="lg:w-1/2 space-y-8">
              {/* Header */}
              <div className="space-y-4">
                <h2
                  ref={titleRef}
                  className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 leading-tight transform-style-3d">
                  About <span className="text-orange-500">Our Restaurant</span>
                </h2>

                <p
                  ref={addToContentRefs}
                  className="text-xl text-gray-600 leading-relaxed transform-style-3d">
                  Welcome to{" "}
                  <span className="font-semibold text-orange-500">
                    Gourmet Haven
                  </span>
                  , where passion meets flavor! We've been serving delicious,
                  freshly prepared meals since 2015, bringing joy to food lovers
                  across the city.
                </p>

                <p
                  ref={addToContentRefs}
                  className="text-xl text-gray-600 leading-relaxed transform-style-3d">
                  Our master chefs use only the freshest, locally-sourced
                  ingredients to create dishes that are both mouth-watering and
                  healthy. Every recipe tells a story of tradition, innovation,
                  and culinary excellence.
                </p>

                <p
                  ref={addToContentRefs}
                  className="text-xl text-gray-600 leading-relaxed transform-style-3d">
                  Whether you're dining in our cozy ambiance, taking out, or
                  ordering online, we ensure that every bite delivers a taste of
                  perfection. Your satisfaction is our top priority.
                </p>
              </div>

              {/* Features Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8">
                {features.map((feature, index) => (
                  <div
                    key={index}
                    ref={addToFeaturesRefs}
                    className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 group hover:-translate-y-2 transform-style-3d"
                    style={{ willChange: "transform" }}>
                    <div className="flex items-start gap-4">
                      <div
                        className={`p-4 rounded-2xl ${feature.bgColor} group-hover:scale-110 transition-transform duration-300`}>
                        <FontAwesomeIcon
                          icon={feature.icon}
                          className={`text-2xl ${feature.color}`}
                        />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-gray-800 mb-2">
                          {feature.title}
                        </h3>
                        <p className="text-gray-600 text-sm">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* CTA Buttons */}
              <div
                ref={buttonsRef}
                className="flex flex-col sm:flex-row gap-4 pt-6">
                <button className="bg-orange-500 cursor-pointer hover:bg-orange-600 text-white px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center gap-3 transform-style-3d">
                  <FontAwesomeIcon icon={faUtensils} />
                  Explore Our Menu
                </button>
                <button className="border-2 cursor-pointer border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-3 transform-style-3d">
                  <FontAwesomeIcon icon={faUsers} />
                  Our Story
                </button>
              </div>

              {/* Signature */}
              <div
                ref={signatureRef}
                className="pt-6 border-t border-orange-100 transform-style-3d">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-orange-500 rounded-2xl flex items-center justify-center">
                    <span className="text-white font-bold text-lg">N</span>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">Noman Khan</p>
                    <p className="text-gray-600 text-sm">Head Chef & Founder</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}

export default About;
