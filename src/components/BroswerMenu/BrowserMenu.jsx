import React, { useEffect, useRef } from "react";
import "./BroswerMenu.css";
import { NavLink } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

function BrowserMenu() {
  const componentRef = useRef(null);
  const titleRef = useRef(null);
  const textRef = useRef(null);
  const cardsRef = useRef([]);
  const buttonRef = useRef(null);

  const menuCategories = [
    {
      id: 1,
      title: "Drinks",
      description: "Refreshing beverages & cocktails",
      icon: "🥤",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200",
      textColor: "text-blue-700",
    },
    {
      id: 2,
      title: "Main Dishes",
      description: "Hearty & delicious main courses",
      icon: "🍽️",
      bgColor: "bg-amber-50",
      borderColor: "border-amber-200",
      textColor: "text-amber-700",
    },
    {
      id: 3,
      title: "Breakfast",
      description: "Morning delights & brunch specials",
      icon: "🍳",
      bgColor: "bg-green-50",
      borderColor: "border-green-200",
      textColor: "text-green-700",
    },
    {
      id: 4,
      title: "Desserts",
      description: "Sweet treats & indulgent delights",
      icon: "🍰",
      bgColor: "bg-pink-50",
      borderColor: "border-pink-200",
      textColor: "text-pink-700",
    },
  ];

  // Add card to refs array
  const addToCardsRef = (el) => {
    if (el && !cardsRef.current.includes(el)) {
      cardsRef.current.push(el);
    }
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // ScrollTrigger animations
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: componentRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse",
        },
      });

      // Title animation
      tl.fromTo(
        titleRef.current,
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
        }
      );

      // Description animation
      tl.fromTo(
        textRef.current,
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
          ease: "power3.out",
        },
        "-=0.5"
      );

      // Cards animation with stagger
      tl.fromTo(
        cardsRef.current,
        {
          opacity: 0,
          y: 100,
          rotationY: 45,
        },
        {
          opacity: 1,
          y: 0,
          rotationY: 0,
          duration: 1,
          stagger: 0.2,
          ease: "power3.out",
        },
        "-=0.3"
      );

      // Button animation
      tl.fromTo(
        buttonRef.current,
        {
          opacity: 0,
          scale: 0.5,
        },
        {
          opacity: 1,
          scale: 1,
          duration: 0.6,
          ease: "elastic.out(1, 0.8)",
        },
        "-=0.2"
      );

      // Add floating animation to icons
      cardsRef.current.forEach((card, index) => {
        gsap.to(card.querySelector(".text-6xl"), {
          y: -10,
          duration: 2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: index * 0.3,
        });
      });

      // Hover animations for cards
      cardsRef.current.forEach((card) => {
        const icon = card.querySelector(".text-6xl");
        const button = card.querySelector("button");
        const border = card.querySelector(".absolute");

        card.addEventListener("mouseenter", () => {
          gsap.to(card, {
            scale: 1.05,
            y: -10,
            duration: 0.3,
            ease: "power2.out",
          });
          gsap.to(icon, {
            scale: 1.2,
            rotation: 360,
            duration: 0.6,
            ease: "back.out(1.7)",
          });
          gsap.to(border, {
            opacity: 1,
            duration: 0.3,
          });
        });

        card.addEventListener("mouseleave", () => {
          gsap.to(card, {
            scale: 1,
            y: 0,
            duration: 0.3,
            ease: "power2.out",
          });
          gsap.to(icon, {
            scale: 1,
            rotation: 0,
            duration: 0.4,
          });
          gsap.to(border, {
            opacity: 0,
            duration: 0.3,
          });
        });
      });
    }, componentRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={componentRef}
      className="min-h-screen bg-gray-50 py-12 px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1
            ref={titleRef}
            className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Our Menu
          </h1>
          {/* <p
            ref={textRef}
            className="menu-text text-center text-sm sm:text-base md:text-lg lg:text-xl text-gray-600 max-w-[90%] sm:max-w-2xl md:max-w-3xl mx-auto leading-relaxed px-2">
            Discover our delicious offerings across different categories. Each
            dish is prepared with the finest ingredients and utmost care.
          </p> */}
        </div>

        <div className="menu-card grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {menuCategories.map((category, index) => (
            <div
              key={category.id}
              ref={addToCardsRef}
              className={`${category.bgColor} ${category.borderColor} border-2 rounded-2xl p-8 cursor-pointer group relative flex flex-col items-center justify-center h-full min-h-[280px] transform-style-3d`}
              style={{
                transformStyle: "preserve-3d",
                willChange: "transform",
              }}>
              <div
                className="text-6xl mb-6 transition-transform duration-300"
                style={{ willChange: "transform" }}>
                {category.icon}
              </div>

              <div className="text-center flex flex-col items-center justify-center flex-grow">
                <h3
                  className={`text-2xl font-bold ${category.textColor} mb-4 transition-colors duration-300`}>
                  {category.title}
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed text-lg transition-all duration-300">
                  {category.description}
                </p>

                <NavLink
                  to="/menu"
                  onClick={() =>
                    window.scrollTo({ top: 0, behavior: "smooth" })
                  }>
                  <button
                    className={`${category.textColor} border-2 ${category.borderColor} px-8 py-3 rounded-full font-semibold hover:bg-white transition-all duration-300 mt-auto cursor-pointer`}
                    style={{ willChange: "transform" }}>
                    View Menu
                  </button>
                </NavLink>
              </div>

              <div
                className={`absolute inset-0 rounded-2xl border-4 ${category.borderColor} opacity-0 transition-opacity duration-300 pointer-events-none`}
                style={{ willChange: "transform, opacity" }}></div>
            </div>
          ))}
        </div>

        <div ref={buttonRef} className="menu-card text-center mt-16">
          <NavLink
            to="/menu"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            <button
              className="bg-amber-500 cursor-grab hover:bg-amber-600 text-white px-10 py-4 rounded-full font-semibold text-lg transition-all duration-300 shadow-lg relative overflow-hidden"
              style={{ willChange: "transform" }}>
              <span className="relative z-10">View Full Menu</span>
              <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-amber-600 opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
            </button>
          </NavLink>
        </div>
      </div>
    </div>
  );
}

export default BrowserMenu;
