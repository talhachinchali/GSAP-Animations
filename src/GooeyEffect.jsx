import { useEffect, useRef } from "react";
import gsap from "gsap";

function GooeyEffect() {
  const cursor = useRef();
useEffect(()=>{
  const handleMousemove = (e) => {
    const x = e.clientX;
    const y = e.clientY;
  
    gsap.to(cursor.current, {
      x,
      y,
      duration: 1.4, // short duration
      ease: "back.out(2)", // smooth ease
    });
  };
  window.addEventListener("mousemove",handleMousemove)
  return () => window.removeEventListener("mousemove", handleMousemove);

})

  
  return (
    <div className="relative">
      

    <div
      className="bg-black relative w-screen h-screen  flex items-center justify-center overflow-hidden "
    >
      {/* SVG Filter - inline for React */}
      <svg width="0" height="0" style={{ position: "absolute", visibility: "hidden" }}>
        <defs>
          <filter id="gooey" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  
              0 1 0 0 0  
              0 0 1 0 0  
              0 0 0 25 -12"
              result="highContrast"
            />
            <feComposite in="SourceGraphic" in2="highContrast" operator="atop" />
          </filter>
        </defs>
      </svg>

      {/* ONLY the blobs container gets the filter - not the entire screen */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ filter: "url(#gooey)" }}
      >
        {/* Moving blob */}
        <div
          ref={cursor}
          className="w-[30px] h-[30px] bg-white rounded-full fixed pointer-events-none"
          style={{ transform: "translate(-50%, -50%)" }}
        ></div>
  <div className="w-full h-[20px] bg-white absolute -top-[20px] left-0 opacity-100"></div>
  <div className="w-full h-[20px] bg-white absolute -bottom-[20px] left-0 opacity-100"></div>
  <div className="w-[20px] h-full bg-white absolute top-0 -left-[20px] opacity-100"></div>
  <div className="w-[20px] h-full bg-white absolute top-0 -right-[20px] opacity-100"></div>

        {/* Static blob in center */}
          {/* <div className="w-20 h-20 bg-white rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div> */}
          <button className="absolute left-1/2 top-1/2 z-10 px-4 py-2 bg-white rounded-md">
        hello
      </button>
        {/* Additional static blobs */}
        <div className="w-16 h-16 bg-white rounded-full absolute top-1/3 left-1/4 -translate-x-1/2 -translate-y-1/2"></div>
        <div className="w-12 h-12 bg-white rounded-full absolute top-2/3 left-3/4 -translate-x-1/2 -translate-y-1/2"></div>
      </div>

      {/* UI elements OUTSIDE the filter container - so they stay sharp */}
      <div className="absolute top-4 left-4 text-white text-sm z-10">
        Move cursor near the white circles to see gooey merge effect
      </div>
    

      {/* Example UI element */}
      
    </div>

      </div>
  );
}

export default GooeyEffect;
