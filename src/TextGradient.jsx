import gsap from "gsap";
import { forwardRef, useRef } from "react";
import {ScrollTrigger} from "gsap/ScrollTrigger"
import { useEffect } from "react";

gsap.registerPlugin(ScrollTrigger)

const TextGradient = forwardRef(({ text},textRef) => {
    const charRef=useRef([]);
    useEffect(()=>{
gsap.fromTo(charRef.current,{
color:"#999"
},{
    color:'black',
    scrollTrigger:{
        trigger:textRef.current,
        scrub:true,
        start:'top 0%',
        end:'top -50%',
        pin:true,
        markers:true
    },
    stagger:0.9
})
    },[])

  return (
    <h1 className="w-1/2">
   { text.split("").map((char,i)=>{
        return(
           <span key={i} ref={(el)=>charRef.current[i]=el} className="inline-block">{char==" "?"\u00A0":char}</span>
        )
    })}
    </h1>
  )
});

export default TextGradient;
