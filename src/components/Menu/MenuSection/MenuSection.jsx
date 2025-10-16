import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import img1 from "../../../assets/images/pexels-bam-awey-5335918 1.png";
import img2 from "../../../assets/images/pexels-maksim-goncharenok-4773769 1.png";
import img3 from "../../../assets/images/pexels-nadin-sh-12956424 1.png";
import img4 from "../../../assets/images/pexels-nicola-barts-7937386 1.png";
import img5 from "../../../assets/images/pexels-pixabay-327158 1.png";
import img6 from "../../../assets/images/pexels-roman-odintsov-5061254 1.png";
import img7 from "../../../assets/images/pexels-ruslan-khmelevsky-7845121 1.png";
import img8 from "../../../assets/images/Mask group.png";
import { useCart } from "../../../Context/CartContext";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./MenuSection.css";

// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

const categories = ["All", "Breakfast", "Main Dishes", "Drinks", "Desserts"];

export const menuItems = [
  {
    id: 1,
    name: "Mint Lemonade",
    category: "Drinks",
    price: "$15",
    image: img1,
    description: "Refreshing mint and lemon blend perfect for summer.",
  },
  {
    id: 2,
    name: "Hawaiian Pizza",
    category: "Main Dishes",
    price: "$8",
    image: img2,
    description: "Classic pizza with pineapple, ham, and cheese.",
  },
  {
    id: 3,
    name: "Martinez Cocktail",
    category: "Drinks",
    price: "$5",
    image: img3,
    description: "Smooth gin-based cocktail with a sweet finish.",
  },
  {
    id: 4,
    name: "Classic Waffles",
    category: "Main Dishes",
    price: "$10",
    image: img4,
    description: "Golden waffles served with syrup and butter.",
  },
  {
    id: 5,
    name: "Cheese Burger",
    category: "Breakfast",
    price: "$9",
    image: img5,
    description: "Juicy beef patty with melted cheese and soft bun.",
  },
  {
    id: 6,
    name: "Chocolate Icecream",
    category: "Desserts",
    price: "$12",
    image: img6,
    description: "Rich and creamy chocolate delight.",
  },
  {
    id: 7,
    name: "Butterscotch Cake",
    category: "Desserts",
    price: "$7",
    image: img7,
    description: "Soft sponge layered with butterscotch frosting.",
  },
  {
    id: 8,
    name: "Fried Eggs",
    category: "Breakfast",
    price: "$11",
    image: img8,
    description: "Sunny-side-up eggs served hot and fresh.",
  },
];

function MenuSection() {
  const { addToCart } = useCart();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const componentRef = useRef(null);
  const titleRef = useRef(null);
  const descriptionRef = useRef(null);
  const buttonsRef = useRef([]);
  const cardsRef = useRef([]);

  const filteredItems =
    selectedCategory === "All"
      ? menuItems
      : menuItems.filter((item) => item.category === selectedCategory);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section entrance animation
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

      // Description animation
      sectionTL.fromTo(
        descriptionRef.current,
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
        "-=0.8"
      );

      // Category buttons animation
      sectionTL.fromTo(
        buttonsRef.current,
        {
          opacity: 0,
          y: 30,
          scale: 0.5,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: "elastic.out(1, 0.8)",
        },
        "-=0.5"
      );

      // Cards animation with sticky effect
      cardsRef.current.forEach((card, index) => {
        // Initial entrance animation
        gsap.fromTo(
          card,
          {
            opacity: 0,
            y: 100,
            rotationY: 90,
            scale: 0.7,
          },
          {
            opacity: 1,
            y: 0,
            rotationY: 0,
            scale: 1,
            duration: 1,
            delay: index * 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              end: "bottom 20%",
              toggleActions: "play none none reverse",
            },
          }
        );

        // Sticky scroll effect - product follows then settles
        gsap.to(card, {
          y: -50,
          scale: 1.02,
          rotationY: 5,
          duration: 0.5,
          ease: "power2.out",
          scrollTrigger: {
            trigger: card,
            start: "top 70%",
            end: "top 30%",
            toggleActions: "play reverse play reverse",
            scrub: true,
          },
        });

        // Hover animations
        const image = card.querySelector("img");
        const button = card.querySelector("button");

        card.addEventListener("mouseenter", () => {
          gsap.to(card, {
            y: -15,
            scale: 1.05,
            boxShadow: "0 25px 50px rgba(0,0,0,0.15)",
            duration: 0.4,
            ease: "power2.out",
          });
          gsap.to(image, {
            scale: 1.1,
            rotation: 2,
            duration: 0.5,
            ease: "power2.out",
          });
          gsap.to(button, {
            backgroundColor: "#ea580c",
            scale: 1.05,
            duration: 0.3,
            ease: "power2.out",
          });
        });

        card.addEventListener("mouseleave", () => {
          gsap.to(card, {
            y: 0,
            scale: 1,
            boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
            duration: 0.4,
            ease: "power2.out",
          });
          gsap.to(image, {
            scale: 1,
            rotation: 0,
            duration: 0.5,
            ease: "power2.out",
          });
          gsap.to(button, {
            backgroundColor: "#f97316",
            scale: 1,
            duration: 0.3,
            ease: "power2.out",
          });
        });
      });

      // Category change animation
      const handleCategoryChange = () => {
        cardsRef.current.forEach((card, index) => {
          gsap.to(card, {
            opacity: 0,
            y: 50,
            scale: 0.8,
            rotationX: -45,
            duration: 0.3,
            onComplete: () => {
              gsap.to(card, {
                opacity: 1,
                y: 0,
                scale: 1,
                rotationX: 0,
                duration: 0.6,
                delay: index * 0.1,
                ease: "back.out(1.7)",
              });
            },
          });
        });
      };

      // Add click handler to category buttons
      buttonsRef.current.forEach((button, index) => {
        button.addEventListener("click", handleCategoryChange);
      });

      return () => {
        buttonsRef.current.forEach((button) => {
          button.removeEventListener("click", handleCategoryChange);
        });
      };
    }, componentRef);

    return () => ctx.revert();
  }, [selectedCategory]);

  const addToButtonsRef = (el) => {
    if (el && !buttonsRef.current.includes(el)) {
      buttonsRef.current.push(el);
    }
  };

  const addToCardsRef = (el) => {
    if (el && !cardsRef.current.includes(el)) {
      cardsRef.current.push(el);
    }
  };

  return (
    <section ref={componentRef} className="py-16 px-6 md:px-12 bg-gray-50">
      {/* HEADING */}
      <div className="text-center mb-10">
        <h2 ref={titleRef} className="text-4xl font-bold text-gray-800 mb-4">
          Our Menu
        </h2>
        <p
          ref={descriptionRef}
          className="text-gray-600 max-w-2xl mx-auto menu-section">
          We consider all the drivers of change, giving you the components you
          need to create a truly delightful food experience.
        </p>
      </div>

      {/* CATEGORY BUTTONS */}
      <div className="menu-item-btn flex flex-wrap justify-center gap-4 mb-12">
        {categories.map((cat) => (
          <button
            key={cat}
            ref={addToButtonsRef}
            onClick={() => setSelectedCategory(cat)}
            className={`px-5 py-2 rounded-full cursor-pointer border text-sm font-medium transition-all duration-300 transform-style-3d ${
              selectedCategory === cat
                ? "bg-orange-500 text-white border-orange-500"
                : "border-gray-300 text-gray-700 hover:bg-orange-100"
            }`}
            style={{ willChange: "transform" }}>
            {cat}
          </button>
        ))}
      </div>

      {/* MENU CARDS */}
      <div className="menu-card grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            ref={addToCardsRef}
            className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 transform-style-3d"
            style={{ willChange: "transform" }}>
            <Link to={`/product/${item.id}`}>
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-48 object-cover rounded-t-2xl cursor-pointer transition-transform duration-300"
                style={{ willChange: "transform" }}
              />
            </Link>
            <div className="p-5">
              <h3 className="text-lg font-semibold text-gray-800">
                {item.name}
              </h3>
              <p className="text-orange-500 font-bold mt-2">{item.price}</p>
              <button
                onClick={() =>
                  addToCart(
                    item,
                    1,
                    "regular",
                    parseFloat(item.price.replace("$", ""))
                  )
                }
                className="mt-4 w-full cursor-pointer bg-orange-500 text-white py-2 rounded-full hover:bg-orange-600 transition-all duration-300 transform hover:scale-105"
                style={{ willChange: "transform" }}>
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default MenuSection;
