import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const ImageReveal = () => {
  const maskRef = useRef(null);
//   useGSAP(()=>{
// gsap.to('h1',{
// scale:400,
// // delay:2,
// // duration:3,
// scrollTrigger:{
//     trigger:maskRef.current,
//     scrub:true,
//     pin:true,
//     start:'top top',
//     end:'top -50%',
//     markers:true
// }
// })
//   })

useGSAP(() => {
    gsap.to(maskRef.current, {
      '--mask-size': '100vw',
      scrollTrigger: {
        trigger: maskRef.current,
        scrub: true,
        start: 'top top',
        end: 'top -50%',
      }
    });
  });

  

  return (
    <div className="relative w-screen h-[200vh] bg-gray-900">
      {/* Bottom image */}
      <div
        className="fixed inset-0 top-0 h-screen w-full"
        style={{
          backgroundImage:
            "url('https://images.pexels.com/photos/33107538/pexels-photo-33107538.jpeg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      {/* White overlay with transparent hole */}
      <div 
  ref={maskRef}
  className="fixed inset-0 bg-white"
  style={{
    '--mask-size': '200px',
    WebkitMask: 'radial-gradient(circle var(--mask-size), transparent var(--mask-size), black var(--mask-size))',
    mask: 'radial-gradient(circle var(--mask-size), transparent var(--mask-size), black var(--mask-size))'
  }}
/>
  {/* <div 
  ref={maskRef}
  className="absolute flex items-center justify-center mix-blend-screen text-black overflow-hidden w-full h-screen bg-white"
 
>
      <h1 style={{ 
  fontFamily: 'Impact, "Arial Black", sans-serif',
  letterSpacing: '-0.05em',
//   fontSize:'12 vw'
//   fontStretch: 'condensed',
//   marginLeft:'-200px'
  
}}>HEROS</h1>
      </div> */}
    </div>
  );
};

export default ImageReveal;
