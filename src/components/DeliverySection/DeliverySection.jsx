import React, { useEffect, useRef } from "react";
import mainImg from "../../assets/images/mid-shot-chef-holding-plate-with-pasta-making-ok-sign 1.png";
import smallImg1 from "../../assets/images/sour-curry-with-snakehead-fish-spicy-garden-hot-pot-thai-food 1.png";
import smallImg2 from "../../assets/images/sadj-iron-pot-with-various-salads 1.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { NavLink, useNavigate } from "react-router-dom";
import "./DeliverySection.css";
import {
  faTruckFast,
  faMobileAlt,
  faMoneyBillWave,
  faStar,
  faClock,
  faShieldAlt,
} from "@fortawesome/free-solid-svg-icons";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

function DeliverySection() {
  const componentRef = useRef(null);
  const titleRef = useRef(null);
  const mainImageRef = useRef(null);
  const smallImagesRef = useRef([]);
  const clockBadgeRef = useRef(null);
  const featuresRef = useRef([]);
  const statsRef = useRef(null);
  const buttonsRef = useRef(null);

  const navigate = useNavigate();

  const handleOrderClick = () => {
    navigate("/menu");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const features = [
    {
      icon: faTruckFast,
      title: "Delivery within 30 minutes",
      description: "Guaranteed fast delivery or your money back.",
    },
    {
      icon: faMoneyBillWave,
      title: "Best Offers & Prices",
      description: "Daily discounts and special offers just for you.",
    },
    {
      icon: faMobileAlt,
      title: "Online Services Available",
      description: "Easy ordering through our mobile app.",
    },
    {
      icon: faShieldAlt,
      title: "100% Safe Delivery",
      description: "Hygienic packaging and contactless service.",
    },
  ];

  const stats = [
    { number: "15K+", label: "Happy Customers" },
    { number: "500+", label: "Delivery Partners" },
    { number: "4.8", label: "Rating", icon: faStar },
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

      // Main image animation
      sectionTL.fromTo(
        mainImageRef.current,
        {
          opacity: 0,
          x: -200,
          scale: 0.7,
          rotationY: 90,
        },
        {
          opacity: 1,
          x: 0,
          scale: 1,
          rotationY: 0,
          duration: 1.5,
          ease: "power3.out",
        },
        "-=0.8"
      );

      // Clock badge animation
      sectionTL.fromTo(
        clockBadgeRef.current,
        {
          opacity: 0,
          scale: 0,
          rotation: 180,
          y: -50,
        },
        {
          opacity: 1,
          scale: 1,
          rotation: 0,
          y: 0,
          duration: 0.8,
          ease: "elastic.out(1, 0.8)",
        },
        "-=1"
      );

      // Small images animation
      sectionTL.fromTo(
        smallImagesRef.current,
        {
          opacity: 0,
          y: 100,
          scale: 0.5,
          rotation: 45,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          rotation: 0,
          duration: 1,
          stagger: 0.3,
          ease: "back.out(1.7)",
        },
        "-=0.5"
      );

      // Stats container animation
      sectionTL.fromTo(
        statsRef.current,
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
        "-=0.3"
      );

      // Features animation
      sectionTL.fromTo(
        featuresRef.current,
        {
          opacity: 0,
          x: 100,
          scale: 0.8,
          rotationY: -45,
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
        "-=0.5"
      );

      // Buttons animation
      sectionTL.fromTo(
        buttonsRef.current?.children,
        {
          opacity: 0,
          y: 50,
          scale: 0.5,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: "elastic.out(1, 0.8)",
        },
        "-=0.3"
      );

      // Continuous animations
      // Floating effect for main image
      gsap.to(mainImageRef.current, {
        y: -10,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // Pulse effect for clock badge
      gsap.to(clockBadgeRef.current, {
        scale: 1.1,
        duration: 1.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // Hover animations for features
      featuresRef.current.forEach((feature, index) => {
        const iconContainer = feature.querySelector(".bg-orange-100");
        const icon = feature.querySelector(".text-orange-500");

        feature.addEventListener("mouseenter", () => {
          gsap.to(feature, {
            y: -8,
            scale: 1.02,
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
        });

        feature.addEventListener("mouseleave", () => {
          gsap.to(feature, {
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
        });
      });

      // Hover animations for buttons
      if (buttonsRef.current) {
        const buttons = buttonsRef.current.querySelectorAll("button");

        buttons.forEach((button) => {
          button.addEventListener("mouseenter", () => {
            gsap.to(button, {
              y: -5,
              scale: 1.05,
              boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
              duration: 0.3,
              ease: "power2.out",
            });
          });

          button.addEventListener("mouseleave", () => {
            gsap.to(button, {
              y: 0,
              scale: 1,
              boxShadow: "0 8px 15px rgba(0,0,0,0.1)",
              duration: 0.3,
              ease: "power2.out",
            });
          });
        });
      }

      // Stats counter animation
      gsap.fromTo(
        ".stat-number",
        {
          textContent: 0,
        },
        {
          textContent: (i) => {
            const values = [15, 500, 4.8];
            return values[i];
          },
          duration: 2,
          stagger: 0.3,
          ease: "power2.out",
          snap: { textContent: 1 },
          scrollTrigger: {
            trigger: statsRef.current,
            start: "top 90%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, componentRef);

    return () => ctx.revert();
  }, []);

  const addToSmallImagesRef = (el) => {
    if (el && !smallImagesRef.current.includes(el)) {
      smallImagesRef.current.push(el);
    }
  };

  const addToFeaturesRef = (el) => {
    if (el && !featuresRef.current.includes(el)) {
      featuresRef.current.push(el);
    }
  };

  return (
    <section
      ref={componentRef}
      className="bg-gradient-to-br from-orange-50 to-amber-50 py-20 px-6 md:px-12 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 mt-8">
          <h2
            ref={titleRef}
            className="text-4xl md:text-5xl font-bold text-gray-800 mb-4 leading-snug">
            Fastest <span className="text-orange-500">Food Delivery</span> in
            City
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-16 devliery-space">
          {/* Left Side - Images */}
          <div className="relative flex flex-col justify-center">
            <div className="relative mt-6">
              <img
                ref={mainImageRef}
                src={mainImg}
                alt="Professional Chef"
                className="w-full h-[480px] object-cover rounded-3xl shadow-2xl transform-style-3d"
                style={{ willChange: "transform" }}
              />

              <div
                ref={clockBadgeRef}
                className="absolute top-4 right-4 bg-white rounded-2xl shadow-lg p-3 transform-style-3d"
                style={{ willChange: "transform" }}>
                <div className="flex items-center gap-2">
                  <FontAwesomeIcon
                    icon={faClock}
                    className="text-orange-500 text-xl"
                  />
                  <div>
                    <p className="font-bold text-gray-800 leading-tight">
                      30 min
                    </p>
                    <p className="text-sm text-gray-600 leading-tight">
                      Delivery
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6 mt-6">
              {[smallImg1, smallImg2].map((img, i) => (
                <div key={i} className="relative group">
                  <img
                    ref={addToSmallImagesRef}
                    src={img}
                    alt={`Small ${i + 1}`}
                    className="w-full h-48 object-cover rounded-2xl shadow-lg transform-style-3d"
                    style={{ willChange: "transform" }}
                  />
                </div>
              ))}
            </div>

            <div
              ref={statsRef}
              className="bg-white rounded-2xl shadow-lg p-6 mt-6 transform-style-3d"
              style={{ willChange: "transform" }}>
              <div className="grid grid-cols-3 gap-4 text-center">
                {stats.map((stat, index) => (
                  <div
                    key={index}
                    className="flex flex-col items-center delivery-stat">
                    <div className="flex items-center gap-1">
                      <span className="text-2xl font-bold text-gray-800 stat-number">
                        {stat.number}
                      </span>
                      {stat.icon && (
                        <FontAwesomeIcon
                          icon={stat.icon}
                          className="text-yellow-500 text-sm"
                        />
                      )}
                    </div>
                    <span className="text-sm text-gray-600 mt-1">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side - Features & Buttons */}
          <div className="flex flex-col justify-center gap-8">
            <div className="space-y-6">
              {features.map((feature, index) => (
                <div
                  key={index}
                  ref={addToFeaturesRef}
                  className="flex items-start gap-6 p-6 bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 group cursor-pointer transform-style-3d"
                  style={{ willChange: "transform" }}>
                  <div className="flex-shrink-0">
                    <div className="bg-orange-100 p-4 rounded-2xl group-hover:bg-orange-500 transition-colors duration-300">
                      <FontAwesomeIcon
                        icon={feature.icon}
                        className="text-orange-500 text-2xl group-hover:text-white transition-colors duration-300"
                      />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-800 mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div ref={buttonsRef} className="flex flex-col sm:flex-row gap-4">
              <NavLink to="https://play.google.com/store/apps/details?id=com.global.foodpanda.android&hl=en">
                <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center gap-3 cursor-pointer">
                  <FontAwesomeIcon icon={faMobileAlt} />
                  Download App
                </button>
              </NavLink>
              <button
                onClick={handleOrderClick}
                className="border-2 border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-3 cursor-pointer">
                <FontAwesomeIcon icon={faTruckFast} />
                Order Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default DeliverySection;
