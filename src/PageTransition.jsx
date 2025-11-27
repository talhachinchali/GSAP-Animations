import React, { useRef, useEffect } from "react";
import gsap from "gsap";

const PageTransition = ({ onComplete }) => {
  const panelsRef = useRef([]);

  useEffect(() => {
    const panels = panelsRef.current;

    const tl = gsap.timeline({
      onComplete: () => onComplete && onComplete(),
    });

    // Opening from left (scaleX grows)
    tl.fromTo(
      panels,
      { scaleX: 0, transformOrigin: "left center" },
      {
        scaleX: 1,
        duration: 0.4,
        stagger: 0.02, // stagger = stair effect
        ease: "power2.out",
        delay:0.5
      }
    )
      // Hold a moment (optional)
      .to(panels, {
        scaleX: 0,
        transformOrigin: "right center", // shrink toward right
        duration: 0.5,
        stagger: 0.02,
        ease: "power2.out",
        delay: 0.3,
      });
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full h-full z-[9999] flex">
      {[...Array(20)].map((_, i) => (
        <div
          key={i}
          ref={(el) => (panelsRef.current[i] = el)}
          className="flex-1 " style={{background:'rgb(168 162 158)'}}
        />
      ))}
    </div>
  );
};

export default PageTransition;
