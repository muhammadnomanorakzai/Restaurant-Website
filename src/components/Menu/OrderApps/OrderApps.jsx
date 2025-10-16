import React, { useEffect, useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faMobileAlt,
  faRocket,
  faStar,
  faClock,
} from "@fortawesome/free-solid-svg-icons";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function OrderApps() {
  const componentRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const featuresRef = useRef([]);
  const appButtonsRef = useRef([]);
  const ctaRef = useRef(null);

  const apps = [
    {
      name: "Uber Eats",
      color: "bg-black hover:bg-gray-800 border-gray-800",
      textColor: "text-white",
      popular: true,
      link: "https://play.google.com/store/apps/details?id=com.ubercab.eats&hl=en",
    },
    {
      name: "Grubhub",
      color:
        "bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 border-red-300",
      textColor: "text-white",
      link: "https://play.google.com/store/apps/details?id=com.grubhub.android&hl=en",
    },
    {
      name: "DoorDash",
      color:
        "bg-gradient-to-r from-red-400 to-red-600 hover:from-red-500 hover:to-red-700 border-red-300",
      textColor: "text-white",
      link: "https://play.google.com/store/apps/details?id=com.dd.doordash&hl=en",
    },
    {
      name: "Postmates",
      color:
        "bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 border-blue-300",
      textColor: "text-white",
      link: "https://play.google.com/store/apps/details?id=com.postmates.android&hl=en",
    },
    {
      name: "Just Eat",
      color:
        "bg-gradient-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600 border-orange-300",
      textColor: "text-white",
      link: "https://play.google.com/store/apps/details?id=com.justeat.app.uk&hl=en",
    },
    {
      name: "Deliveroo",
      color:
        "bg-gradient-to-r from-blue-400 to-cyan-500 hover:from-blue-500 hover:to-cyan-600 border-blue-300",
      textColor: "text-white",
      link: "https://play.google.com/store/apps/details?id=com.deliveroo.orderapp&hl=en",
    },
  ];

  const features = [
    { icon: faRocket, text: "Lightning Fast Delivery" },
    { icon: faStar, text: "Best Rated Service" },
    { icon: faClock, text: "24/7 Available" },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section timeline
      const sectionTL = gsap.timeline({
        scrollTrigger: {
          trigger: componentRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse",
        },
      });

      // Badge animation
      sectionTL.fromTo(
        ".app-badge",
        {
          opacity: 0,
          scale: 0,
          rotation: -180,
        },
        {
          opacity: 1,
          scale: 1,
          rotation: 0,
          duration: 0.8,
          ease: "back.out(1.7)",
        }
      );

      // Title animation
      sectionTL.fromTo(
        titleRef.current,
        {
          opacity: 0,
          y: 100,
          scale: 0.9,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1.2,
          ease: "power3.out",
        },
        "-=0.5"
      );

      // Subtitle animation
      sectionTL.fromTo(
        subtitleRef.current,
        {
          opacity: 0,
          y: 50,
          filter: "blur(10px)",
        },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.8,
          ease: "power2.out",
        },
        "-=0.8"
      );

      // Features animation
      sectionTL.fromTo(
        featuresRef.current,
        {
          opacity: 0,
          x: -50,
          scale: 0.8,
        },
        {
          opacity: 1,
          x: 0,
          scale: 1,
          duration: 0.6,
          stagger: 0.2,
          ease: "back.out(1.7)",
        },
        "-=0.5"
      );

      // App buttons animation with wave effect
      sectionTL.fromTo(
        appButtonsRef.current,
        {
          opacity: 0,
          y: 100,
          scale: 0.5,
          rotationY: 90,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          rotationY: 0,
          duration: 1,
          stagger: {
            amount: 0.6,
            grid: "auto",
            from: "center",
          },
          ease: "elastic.out(1, 0.8)",
        },
        "-=0.3"
      );

      // CTA section animation
      sectionTL.fromTo(
        ctaRef.current,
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
          ease: "power2.out",
        },
        "-=0.5"
      );

      // Continuous floating animation for background elements
      gsap.to(".bg-decoration", {
        y: -20,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: 0.5,
      });

      // Hover animations for app buttons
      appButtonsRef.current.forEach((button, index) => {
        const border = button.querySelector(".border-effect");

        button.addEventListener("mouseenter", () => {
          gsap.to(button, {
            y: -8,
            scale: 1.05,
            duration: 0.3,
            ease: "power2.out",
          });
          gsap.to(border, {
            opacity: 1,
            scale: 1.02,
            duration: 0.3,
            ease: "power2.out",
          });
        });

        button.addEventListener("mouseleave", () => {
          gsap.to(button, {
            y: 0,
            scale: 1,
            duration: 0.3,
            ease: "power2.out",
          });
          gsap.to(border, {
            opacity: 0,
            scale: 1,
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

  const addToAppButtonsRef = (el) => {
    if (el && !appButtonsRef.current.includes(el)) {
      appButtonsRef.current.push(el);
    }
  };

  return (
    <section
      ref={componentRef}
      className="bg-gradient-to-br from-orange-50 to-amber-50 py-20 px-6 lg:px-16 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 left-0 w-32 h-32 bg-orange-200 rounded-full opacity-20 -translate-x-16 -translate-y-16 bg-decoration"></div>
      <div className="absolute bottom-0 right-0 w-40 h-40 bg-amber-200 rounded-full opacity-20 translate-x-20 translate-y-20 bg-decoration"></div>
      <div className="absolute top-1/2 left-1/4 w-20 h-20 bg-yellow-200 rounded-full opacity-30 bg-decoration"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
          {/* Left Side - Content */}
          <div className="lg:w-1/2 space-y-8">
            {/* Header */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <div className="bg-orange-500 text-white p-2 rounded-xl app-badge">
                  <FontAwesomeIcon icon={faMobileAlt} className="text-lg" />
                </div>
                <span className="bg-orange-500 text-white px-4 py-1 rounded-full text-sm font-semibold app-badge">
                  Available on Apps
                </span>
              </div>

              <h2
                ref={titleRef}
                className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 leading-tight">
                Order Through Your{" "}
                <span className="text-orange-500">Favorite Apps</span>
              </h2>
              <p
                ref={subtitleRef}
                className="text-xl text-gray-600 leading-relaxed">
                Get your favorite meals delivered fast through our partner apps.
                Choose from multiple delivery services for the best experience.
              </p>
            </div>

            {/* Features */}
            <div className="space-y-4">
              {features.map((feature, index) => (
                <div
                  key={index}
                  ref={addToFeaturesRef}
                  className="flex items-center gap-4 transform-style-3d">
                  <div className="w-12 h-12 bg-white rounded-xl shadow-md flex items-center justify-center">
                    <FontAwesomeIcon
                      icon={feature.icon}
                      className="text-orange-500 text-lg"
                    />
                  </div>
                  <span className="text-lg font-semibold text-gray-700">
                    {feature.text}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side - App Buttons */}
          <div className="lg:w-1/2">
            <div className="grid grid-cols-2 gap-6">
              {apps.map((app, index) => (
                <div key={index} className="relative group">
                  <a
                    href={app.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block">
                    <button
                      ref={addToAppButtonsRef}
                      className={`w-full ${app.color} ${app.textColor} font-semibold cursor-pointer py-5 px-4 rounded-2xl shadow-lg transition-all duration-300 transform group-hover:scale-105 group-hover:shadow-xl border-2 flex items-center justify-center gap-2 transform-style-3d`}
                      style={{ willChange: "transform" }}>
                      <span className="text-lg font-bold">{app.name}</span>
                      {app.popular && (
                        <span className="bg-yellow-400 text-yellow-900 text-xs px-2 py-1 rounded-full font-bold">
                          POPULAR
                        </span>
                      )}
                    </button>
                  </a>

                  {/* Hover Border Effect */}
                  <div className="absolute inset-0 rounded-2xl border-4 border-orange-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none border-effect"></div>
                </div>
              ))}
            </div>

            {/* Additional Info */}
            <div className="mt-8 bg-white rounded-2xl shadow-lg p-6 text-center transform-style-3d">
              <p className="text-gray-600 mb-3">
                <span className="font-semibold text-orange-500">
                  Special Offer:
                </span>{" "}
                First order gets 20% off!
              </p>
              <p className="text-sm text-gray-500">
                Available on all delivery platforms
              </p>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div ref={ctaRef} className="text-center mt-16">
          <div className="bg-white rounded-2xl shadow-lg p-8 max-w-2xl mx-auto transform-style-3d">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              Can't Decide Which App to Use?
            </h3>
            <p className="text-gray-600 mb-6">
              Order directly through our website for exclusive deals and faster
              service!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-orange-500 hover:bg-orange-600 text-white cursor-pointer px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg">
                Order Directly
              </button>
              <button className="border-2 border-orange-500 cursor-pointer text-orange-500 hover:bg-orange-500 hover:text-white px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 transform hover:scale-105">
                Compare Prices
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
