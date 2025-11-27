import React, { useEffect, useRef } from "react";
import "./flashTextcss.css";

const FlashTextCss = () => {
  const lightRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (lightRef.current) {
        lightRef.current.style.background = `
          radial-gradient(
            circle at ${e.clientX}px ${e.clientY}px,
            transparent 10%,
            rgba(0,0,0,0.95) 20%
          )
        `;
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="w-screen h-screen bg-black flex justify-center items-center relative overflow-hidden">
      <h1 className="text-6xl font-bold text-white relative z-10">
        Oh My Gosh pyar dilon ka mela hai
      </h1>
      <div ref={lightRef} className="light"></div>
    </div>
  );
};

export default FlashTextCss;
