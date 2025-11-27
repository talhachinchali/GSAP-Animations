import React from 'react'
import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const scrollTrigger = () => {
    const box=useRef();
    const secondDiv=useRef();
  
    useGSAP(()=>{
      gsap.from(box.current,{
        scrollTrigger: {
          trigger: box.current,   // element that triggers
          start: "top 50%",    // when box top hits center of viewport
          end: "top 0%",           // scroll distance
          scrub: true,            // smooth scrubbing
          pin: true,              // keeps the box pinned
          // markers: true           // shows markers (for debugging)
        }
  
      })
      gsap.to('.hero-text',{
        // transform:'translateX(-75vw)',
        xPercent:-45,
        scrollTrigger:{
          trigger:secondDiv.current,
          start:'top 0%',
          end:'top -100%',
          scrub:true,
          pin:true,
          // markers:true
        }
      })
    })
  return (
    <>
    <div className="flex justify-center items-center w-full h-screen bg-white">
    <div ref={box} className="bg-red-500 w-32 h-32 relative z-1"></div>
  </div>

  {/* Blue section */}
  <div ref={secondDiv} className="h-screen w-full bg-blue-300 flex items-center ">
<p className='hero-text font-bold text-7xl text-center text-[27vw]'>EXPERIENCES</p>
  </div>
  <div className="h-screen w-full bg-pink-300 "></div>
  </>
  )
}

export default scrollTrigger