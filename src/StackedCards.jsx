import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const StackedCards = () => {
  const containerRef = useRef(null);
  const cardsRef = useRef([]);

  const cardsData = [
    { title: "Card 1", desc: "This is the description for card 1." },
    { title: "Card 2", desc: "This is the description for card 2." },
    { title: "Card 3", desc: "This is the description for card 3." },
    { title: "Card 4", desc: "This is the description for card 4." },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = cardsRef.current;
      const steps = cards.length - 1; // number of reveal steps

      // Set initial positions: card0 at 0, card1 at 100%, card2 at 200%, ...
      cards.forEach((card, i) => {
        gsap.set(card, { yPercent: i * 100 });
      });

      // Timeline pinned to the container. The total scroll length equals number of steps * 100% viewport.
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: `+=${steps * 100}%`, // each step uses 100% of viewport height
          scrub: true,
          pin: true,
          markers: false, // set true while debugging
        },
      });

      // Animate each card (except the first) up to yPercent: 0, sequentially
      // Each animation takes 1 unit of timeline; timeline length = steps
      for (let i = 1; i < cards.length; i++) {
        console.log("saiyaara")
        tl.to(
          cards[i],
          { yPercent: i*15, ease: "none", duration: 1 },
          // position each to play sequentially: 0,1,2,... (i-1)
         i-1
        );
      }

      // optional: refresh after fonts/images
      ScrollTrigger.refresh();
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="w-full bg-neutral-100">
      <div
        ref={containerRef}
        className="relative w-full h-screen flex items-start justify-center overflow-hidden"
      >
        {/* <h1 style={{transform:'translate(0%,80vh'}}> hello world</h1> */}
        {/* card stack area */}
        <div className="relative w-[560px] h-[360px]">
          {cardsData.map((card, i) => (
            <div
              key={i}
              ref={(el) => (cardsRef.current[i] = el)}
              className="absolute top-0 left-0 w-full h-full rounded-2xl shadow-xl border overflow-hidden"
              style={{
                background: "white",
                zIndex: i + 1, // later cards are above earlier ones
              }}
            >
              <div className="px-6 py-4 border-b">
                <h2 className="text-2xl font-semibold">{card.title}</h2>
              </div>
              <div className="p-6">
                <p className="text-gray-600 leading-relaxed">{card.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* spacer so page can continue after the pinned section */}
      <div className="h-[50vh]" />
    </section>
  );
};

export default StackedCards;
