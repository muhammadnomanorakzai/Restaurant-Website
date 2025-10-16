import React from "react";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Header from "../Header/Header";
import Hero from "../Hero/Hero";
import BrowserMenu from "../BroswerMenu/BrowserMenu";
import AboutSection from "../AboutSection/AboutSection";
import EventSection from "../EventSection/EventSection";
import DeliverySection from "../DeliverySection/DeliverySection";
import CustomerTestimonials from "../CustomerTestimonials/CustomerTestimonials";
import Footer from "../Footer/Footer";
gsap.registerPlugin(ScrollTrigger);

function Home() {
  const homeRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Global page entrance animation
      gsap.fromTo(
        ".page-section",
        {
          opacity: 0,
          y: 50,
        },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.3,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".page-section",
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse",
            markers: false, // Set to true for debugging
          },
        }
      );

      // Parallax effect for background elements
      gsap.to(".parallax-bg", {
        yPercent: -30,
        ease: "none",
        scrollTrigger: {
          trigger: ".parallax-container",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }, homeRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={homeRef} className="home-container">
      <Header />
      {/* Hero Section - No ScrollTrigger, it has its own animations */}
      <section className="hero-section">
        <Hero />
      </section>

      {/* Browser Menu Section */}
      <section className="page-section browser-menu-section">
        <BrowserMenu />
      </section>

      {/* About Section */}
      <section className="page-section about-section">
        <AboutSection />
      </section>

      {/* Delivery Section */}
      <section className="page-section delivery-section">
        <DeliverySection />
      </section>

      {/* Event Section */}
      <section className="page-section event-section">
        <EventSection />
      </section>

      {/* Testimonials Section */}
      <section className="page-section testimonials-section">
        <CustomerTestimonials />
      </section>

      {/* Footer Section */}
      <section className="page-section footer-section">
        <Footer />
      </section>
    </div>
  );
}

export default Home;
