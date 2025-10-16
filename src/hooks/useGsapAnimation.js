import { useEffect, useRef } from "react";
import { gsap } from "gsap";

// Fade in up animation
export const useFadeInUp = (duration = 1, delay = 0) => {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (element) {
      gsap.fromTo(
        element,
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration, delay, ease: "power2.out" }
      );
    }
  }, []);

  return ref;
};

// Stagger animation for multiple elements
export const useStaggerAnimation = (duration = 0.5, stagger = 0.1) => {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (element) {
      gsap.fromTo(
        element.children,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration, stagger, ease: "power2.out" }
      );
    }
  }, []);

  return ref;
};

// Scale in animation
export const useScaleIn = (duration = 0.8, delay = 0) => {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (element) {
      gsap.fromTo(
        element,
        { scale: 0.8, opacity: 0 },
        { scale: 1, opacity: 1, duration, delay, ease: "back.out(1.7)" }
      );
    }
  }, []);

  return ref;
};
