import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const ImageTrail = () => {
  const images = [
    'https://images.unsplash.com/photo-1533422902779-aff35862e462?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8aG9yaXpvbnRhbHxlbnwwfHwwfHx8MA%3D%3D',
    'https://images.unsplash.com/photo-1598449356475-b9f71db7d847?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8aG9yaXpvbnRhbHxlbnwwfHwwfHx8MA%3D%3D',
    'https://plus.unsplash.com/premium_photo-1671987552220-973918c6f3dc?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8aG9yaXpvbnRhbHxlbnwwfHwwfHx8MA%3D%3D',
    'https://images.unsplash.com/photo-1587387119725-9d6bac0f22fb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8aG9yaXpvbnRhbHxlbnwwfHwwfHx8MA%3D%3D',
    'https://images.unsplash.com/photo-1489829024224-f5ef0434a0ca?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGhvcml6b250YWx8ZW58MHx8MHx8fDA%3D',
    'https://plus.unsplash.com/premium_photo-1672116453014-58e0b56aa14c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fGhvcml6b250YWx8ZW58MHx8MHx8fDA%3D',
    'https://images.unsplash.com/photo-1657161540865-a46753494068?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGhvcml6b250YWx8ZW58MHx8MHx8fDA%3D',
    'https://plus.unsplash.com/premium_photo-1669868116752-acd4bc7bc6a2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGhvcml6b250YWx8ZW58MHx8MHx8fDA%3D',
    'https://images.unsplash.com/photo-1598084991519-c90900bc9df0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGhvcml6b250YWx8ZW58MHx8MHx8fDA%3D',
    'https://images.unsplash.com/photo-1716971637496-cf9e12489a1d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjF8fGhvcml6b250YWx8ZW58MHx8MHx8fDA%3D'
  ]; // Add your images here

  const containerRef = useRef(null);
  const lastPos = useRef({ x: 0, y: 0 });
  const lastImageIndex = useRef(0);

  const THRESHOLD = 100; // Minimum distance to spawn next image

  const handleMouseMove = (e) => {
    const mouseX = e.clientX;
    const mouseY = e.clientY;

    const dx = mouseX - lastPos.current.x;
    const dy = mouseY - lastPos.current.y;
    const distance = Math.sqrt(dx * dx + dy * dy);

    if (distance > THRESHOLD) {
      spawnImage(mouseX, mouseY);
      lastPos.current = { x: mouseX, y: mouseY };
    }
  };

  const spawnImage = (x, y) => {
    if (!containerRef.current) return;

    const img = document.createElement('img');
    img.src = images[lastImageIndex.current];
    img.style.position = 'absolute';
    img.style.left = `${x}px`;
    img.style.top = `${y}px`;
    img.style.width = '200px';
    img.style.height = '200px';
    img.style.borderRadius='20px';
    img.style.pointerEvents = 'none';
    img.style.opacity = 0;
    img.style.transform = 'scale(0.5)';

    containerRef.current.appendChild(img);

    // Animate image using GSAP
    gsap.to(img, {
      opacity: 1,
      scale: 1,
      duration: 0.3,
      ease: 'power2.out',
      onComplete: () => {
        gsap.to(img, {
          opacity: 0,
          yPercent:100,
        //   scale: 0.5,
          duration: 0.5,
          delay: 0.3,
          onComplete: () => img.remove(),
        });
      },
    });

    // Move to next image
    lastImageIndex.current = (lastImageIndex.current + 1) % images.length;
  };

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div ref={containerRef} className="flex justify-center items-center" style={{ position: 'relative', height: '100vh', width: '100vw' }}>
      <h1 className="font-semibold relative z-2 text-red-400">ImageTrail Effect</h1>
    </div>
  );
};

export default ImageTrail;
