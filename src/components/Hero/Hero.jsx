import React, { useRef, useEffect } from "react";
import heroImage from "../../assets/images/image 110.png";
import "./Hero.css";
import { NavLink } from "react-router-dom";
import { gsap } from "gsap";

function Hero() {
  const backgroundImageStyle = {
    backgroundImage: `url(${heroImage})`,
  };

  // Refs for animation
  const heroRef = useRef(null);
  const overlayRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const buttonsRef = useRef(null);
  const featuresRef = useRef(null);
  const scrollIndicatorRef = useRef(null);

  // Hero section animation
  useEffect(() => {
    const tl = gsap.timeline();

    // Background image fade in
    tl.fromTo(
      heroRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 1.5, ease: "power2.inOut" }
    );

    // Overlay fade in
    tl.fromTo(
      overlayRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 1, ease: "power2.out" },
      "-=1"
    );

    // Title animation - split text effect
    tl.fromTo(
      titleRef.current,
      {
        y: 100,
        opacity: 0,
        scale: 1.1,
      },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 1.2,
        ease: "power3.out",
      },
      "-=0.5"
    );

    // Subtitle animation
    tl.fromTo(
      subtitleRef.current,
      {
        y: 50,
        opacity: 0,
        rotationX: 45,
      },
      {
        y: 0,
        opacity: 1,
        rotationX: 0,
        duration: 1,
        ease: "power2.out",
      },
      "-=0.8"
    );

    // Buttons animation with stagger
    tl.fromTo(
      buttonsRef.current?.children,
      {
        y: 30,
        opacity: 0,
        scale: 0.8,
      },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.8,
        stagger: 0.2,
        ease: "back.out(1.7)",
      },
      "-=0.5"
    );

    // Features animation with stagger
    tl.fromTo(
      featuresRef.current?.children,
      {
        x: -50,
        opacity: 0,
        scale: 0.5,
      },
      {
        x: 0,
        opacity: 1,
        scale: 1,
        duration: 0.6,
        stagger: 0.15,
        ease: "power2.out",
      },
      "-=0.3"
    );

    // Scroll indicator animation
    tl.fromTo(
      scrollIndicatorRef.current,
      {
        y: -20,
        opacity: 0,
        scale: 0,
      },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.8,
        ease: "elastic.out(1, 0.5)",
      },
      "-=0.2"
    );

    // Continuous bounce animation for scroll indicator
    gsap.to(scrollIndicatorRef.current, {
      y: 10,
      duration: 1.5,
      repeat: -1,
      yoyo: true,
      ease: "power1.inOut",
      delay: 2,
    });
  }, []);

  // Hover animations for buttons
  const handleButtonHover = (e) => {
    gsap.to(e.target, {
      y: -5,
      boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
      duration: 0.3,
      ease: "power2.out",
    });
  };

  const handleButtonHoverOut = (e) => {
    gsap.to(e.target, {
      y: 0,
      boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
      duration: 0.3,
      ease: "power2.out",
    });
  };

  // Hover animations for features
  const handleFeatureHover = (e) => {
    const dot = e.target.querySelector(".w-2");
    gsap.to(dot, {
      scale: 1.5,
      duration: 0.2,
      ease: "power2.out",
    });
    gsap.to(e.target, {
      x: 5,
      duration: 0.3,
      ease: "power2.out",
    });
  };

  const handleFeatureHoverOut = (e) => {
    const dot = e.target.querySelector(".w-2");
    gsap.to(dot, {
      scale: 1,
      duration: 0.2,
      ease: "power2.out",
    });
    gsap.to(e.target, {
      x: 0,
      duration: 0.3,
      ease: "power2.out",
    });
  };

  return (
    <div
      ref={heroRef}
      className="relative bg-cover bg-center bg-no-repeat h-[90vh] flex items-center justify-center parallax-container"
      style={backgroundImageStyle}>
      {/* Background Overlay */}
      <div
        ref={overlayRef}
        className="absolute inset-0 bg-opacity-60 parallax-bg"></div>

      {/* Main Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
        {/* Main Title */}
        <h1
          ref={titleRef}
          className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
          Welcome to <span className="text-orange-400">Flavor Haven</span>
        </h1>

        {/* Subtitle */}
        <p
          ref={subtitleRef}
          className="text-lg md:text-xl lg:text-2xl max-w-3xl mx-auto mb-8 leading-relaxed">
          Experience the best dishes made with love and served with passion.
          Fresh ingredients, cozy ambiance, and unforgettable taste.
        </p>

        {/* Buttons */}
        <div
          ref={buttonsRef}
          className="hero-juice flex flex-col sm:flex-row justify-center gap-4 sm:gap-6">
          <NavLink to="/menu">
            <button
              onMouseEnter={handleButtonHover}
              onMouseLeave={handleButtonHoverOut}
              className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg cursor-pointer">
              Order Now
            </button>
          </NavLink>
          <NavLink to="/booktable">
            <button
              onMouseEnter={handleButtonHover}
              onMouseLeave={handleButtonHoverOut}
              className="border-2 cursor-pointer border-orange-400 text-orange-400 hover:bg-orange-400 hover:text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105">
              Reserve Table
            </button>
          </NavLink>
        </div>

        {/* Features */}
        <div
          ref={featuresRef}
          className="hero-juice mt-12 flex flex-wrap justify-center gap-8 text-sm md:text-base">
          <div
            className="flex items-center gap-2 cursor-pointer"
            onMouseEnter={handleFeatureHover}
            onMouseLeave={handleFeatureHoverOut}>
            <div className="w-2 h-2 bg-orange-400 rounded-full transition-transform duration-300"></div>
            <span>Fresh Ingredients</span>
          </div>
          <div
            className="flex items-center gap-2 cursor-pointer"
            onMouseEnter={handleFeatureHover}
            onMouseLeave={handleFeatureHoverOut}>
            <div className="w-2 h-2 bg-orange-400 rounded-full transition-transform duration-300"></div>
            <span>Expert Chefs</span>
          </div>
          <div
            className="flex items-center gap-2 cursor-pointer"
            onMouseEnter={handleFeatureHover}
            onMouseLeave={handleFeatureHoverOut}>
            <div className="w-2 h-2 bg-orange-400 rounded-full transition-transform duration-300"></div>
            <span>Cozy Ambiance</span>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        ref={scrollIndicatorRef}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 cursor-pointer">
        <div className="animate-bounce">
          <svg
            className="w-6 h-6 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}

export default Hero;
