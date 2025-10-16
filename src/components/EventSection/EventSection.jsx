import React, { useEffect, useRef } from "react";
import catering from "../../assets/images/group-friends-eating-restaurant 1.png";
import birthday from "../../assets/images/charming-female-blowing-candles-birthday-cake-after-making-her-wish-party 1.png";
import wedding from "../../assets/images/Mask group.png";
import corporate from "../../assets/images/kebab-set-table 1.png";
import "./EventSection.css";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

function EventSection() {
  const componentRef = useRef(null);
  const titleRef = useRef(null);
  const cardsRef = useRef([]);

  const events = [
    {
      id: 1,
      title: "Catering Services",
      description:
        "We provide professional catering for all occasions, delivering fresh, flavorful food right to your venue.",
      image: catering,
    },
    {
      id: 2,
      title: "Birthday Parties",
      description:
        "Celebrate your special day with customized cakes, decorations, and delicious food that make it memorable.",
      image: birthday,
    },
    {
      id: 3,
      title: "Weddings",
      description:
        "Make your wedding unforgettable with elegant setups, premium menus, and seamless service from our expert team.",
      image: wedding,
    },
    {
      id: 4,
      title: "Corporate Events",
      description:
        "From meetings to product launches, we handle all event details so you can focus on success and celebration.",
      image: corporate,
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(
        titleRef.current,
        {
          opacity: 0,
          y: 50,
          scale: 0.9,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: titleRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Cards animation with stagger
      gsap.fromTo(
        cardsRef.current,
        {
          opacity: 0,
          y: 100,
          rotationY: 45,
          scale: 0.8,
        },
        {
          opacity: 1,
          y: 0,
          rotationY: 0,
          scale: 1,
          duration: 1,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: cardsRef.current[0],
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Hover animations
      cardsRef.current.forEach((card) => {
        const img = card.querySelector("img");

        card.addEventListener("mouseenter", () => {
          gsap.to(card, {
            y: -10,
            duration: 0.3,
            ease: "power2.out",
          });
          gsap.to(img, {
            scale: 1.1,
            rotation: 1,
            duration: 0.4,
            ease: "power2.out",
          });
        });

        card.addEventListener("mouseleave", () => {
          gsap.to(card, {
            y: 0,
            duration: 0.3,
            ease: "power2.out",
          });
          gsap.to(img, {
            scale: 1,
            rotation: 0,
            duration: 0.4,
            ease: "power2.out",
          });
        });
      });
    }, componentRef);

    return () => ctx.revert();
  }, []);

  const addToCardsRef = (el) => {
    if (el && !cardsRef.current.includes(el)) {
      cardsRef.current.push(el);
    }
  };

  return (
    <section ref={componentRef} className="bg-gray-50 py-20 px-6 md:px-12">
      <div className="max-w-7xl mx-auto text-center">
        <h2 ref={titleRef} className="text-4xl font-bold text-gray-800 mb-16">
          We also offer unique services for your events
        </h2>
        <div className="event-section grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {events.map((event) => (
            <div
              key={event.id}
              ref={addToCardsRef}
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2 transform-style-3d">
              <div className="w-full h-48 overflow-hidden">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover transition-transform duration-300"
                  style={{ willChange: "transform" }}
                />
              </div>

              <div className="p-6 text-center">
                <h3 className="text-2xl font-semibold text-gray-800 mb-3">
                  {event.title}
                </h3>
                <p className="text-gray-600 leading-relaxed text-sm md:text-base">
                  {event.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default EventSection;
