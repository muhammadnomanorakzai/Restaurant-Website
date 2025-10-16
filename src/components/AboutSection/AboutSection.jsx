import React, { useEffect, useRef } from "react";
import aboutImage from "../../assets/images/img.png";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

function AboutSection() {
  const componentRef = useRef(null);
  const imageRef = useRef(null);
  const contentRef = useRef(null);
  const titleRef = useRef(null);
  const textRefs = useRef([]);
  const buttonRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // ScrollTrigger timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: componentRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse",
        },
      });

      // Image animation
      tl.fromTo(
        imageRef.current,
        {
          opacity: 0,
          x: -100,
          scale: 0.8,
          rotationY: 90,
        },
        {
          opacity: 1,
          x: 0,
          scale: 1,
          rotationY: 0,
          duration: 1.2,
          ease: "power3.out",
        }
      );

      // Title animation
      tl.fromTo(
        titleRef.current,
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

      // Text paragraphs animation
      tl.fromTo(
        textRefs.current,
        {
          opacity: 0,
          y: 30,
          x: 50,
        },
        {
          opacity: 1,
          y: 0,
          x: 0,
          duration: 0.6,
          stagger: 0.2,
          ease: "power2.out",
        },
        "-=0.5"
      );

      // Button animation
      tl.fromTo(
        buttonRef.current,
        {
          opacity: 0,
          scale: 0.5,
          rotation: -180,
        },
        {
          opacity: 1,
          scale: 1,
          rotation: 0,
          duration: 0.8,
          ease: "back.out(1.7)",
        },
        "-=0.3"
      );

      // Continuous floating animation for image
      gsap.to(imageRef.current, {
        y: -10,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, componentRef);

    return () => ctx.revert();
  }, []);

  const addToTextRefs = (el) => {
    if (el && !textRefs.current.includes(el)) {
      textRefs.current.push(el);
    }
  };

  return (
    <section ref={componentRef} className="bg-white py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-12">
        {/* Left Side - Image */}
        <div className="flex justify-center">
          <img
            ref={imageRef}
            src={aboutImage}
            alt="Delicious Food"
            className="rounded-2xl shadow-lg w-full max-w-md object-cover transform-style-3d"
            style={{ willChange: "transform" }}
          />
        </div>

        {/* Right Side - Text */}
        <div ref={contentRef}>
          <h2 ref={titleRef} className="text-4xl font-bold text-gray-800 mb-6">
            We Provide Healthy Food for Your Family
          </h2>

          <p ref={addToTextRefs} className="text-gray-600 mb-4 leading-relaxed">
            Our story began with a vision to create a unique dining experience
            that merges fine dining, exceptional service, and a vibrant
            ambiance.
          </p>

          <p ref={addToTextRefs} className="text-gray-600 mb-4 leading-relaxed">
            Rooted in our city's rich culinary culture, we aim to honor our
            local roots while infusing a global palate.
          </p>

          <p ref={addToTextRefs} className="text-gray-600 mb-8 leading-relaxed">
            At our place, we believe dining is not just about food, but also
            about the overall experience. Our staff, renowned for their warmth
            and dedication, strives to make every visit unforgettable.
          </p>

          <button
            ref={buttonRef}
            className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 cursor-pointer transform hover:scale-105 shadow-lg">
            More About Us
          </button>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
