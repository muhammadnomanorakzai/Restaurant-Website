import React, { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { gsap } from "gsap";

const PageTransition = ({ children }) => {
  const location = useLocation();
  const transitionRef = useRef(null);

  useEffect(() => {
    // Animate in when route changes
    gsap.fromTo(
      transitionRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }
    );
  }, [location.pathname]);

  return (
    <div ref={transitionRef} className="page-transition">
      {children}
    </div>
  );
};

export default PageTransition;
