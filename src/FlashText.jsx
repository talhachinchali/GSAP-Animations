import { useRef, useEffect, useState, useCallback } from "react";

// The canvas component that renders the text and flashlight effect
const PreciseFlashText = ({
  text,
  fontSize = 60,
  fontFamily = "Arial, sans-serif",
  fontWeight = "bold",
  width = 800,
  flashRadius = 100,
  dimOpacity = 0.3,
  brightOpacity = 1,
  textColor = "white",
  mousePos,
  isHovering,
  className = "",
  lineWidth = 1300
}) => {
  const canvasRef = useRef(null);
  const animationRef = useRef();

  // New ref for the eased mouse position
  const easedMousePosRef = useRef({ x: -1000, y: -1000 });
  const easedFactor = 0.05;

  // Utility function to get wrapped text lines and the required canvas height
  const getWrappedLinesAndHeight = useCallback(() => {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    const dpr = window.devicePixelRatio || 1;
    ctx.font = `${fontWeight} ${fontSize * dpr}px ${fontFamily}`;

    const words = text.split(" ");
    let lines = [];
    let currentLine = words[0];
    const lineHeightRatio = 1.4; // A common ratio for line spacing

    for (let i = 1; i < words.length; i++) {
      const word = words[i];
      const testLine = currentLine + " " + word;
      const testWidth = ctx.measureText(testLine).width;
      const maxWidth = lineWidth * dpr;

      if (testWidth > maxWidth && i > 0) {
        lines.push(currentLine);
        currentLine = word;
      } else {
        currentLine = testLine;
      }
    }
    lines.push(currentLine);

    const requiredHeight = lines.length * (fontSize * lineHeightRatio);
    return { lines, requiredHeight };
  }, [text, fontSize, fontFamily, fontWeight, lineWidth]);


  const drawText = useCallback((currentEasedPos) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const { lines } = getWrappedLinesAndHeight();
    const ctx = canvas.getContext("2d");
    const dpr = window.devicePixelRatio || 1;
    const lineHeight = fontSize * 1.4;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Set up text properties
    ctx.font = `${fontWeight} ${fontSize * dpr}px ${fontFamily}`;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";

    const startX = 20;
    const initialY = (canvas.height - lines.length * lineHeight) / 2 + lineHeight / 2;

    // Step 1: ALWAYS draw dim base text
    ctx.fillStyle = `rgba(${hexToRgb(textColor)}, ${dimOpacity})`;
    lines.forEach((line, index) => {
      ctx.fillText(line, startX, initialY + index * lineHeight);
    });

    // Step 2: Only add bright spotlight if mouse is hovering
    if (!isHovering) return;

    const canvasRect = canvas.getBoundingClientRect();
    const mouseXOnCanvas = (currentEasedPos.x - canvasRect.left) * dpr;
    const mouseYOnCanvas = (currentEasedPos.y - canvasRect.top) * dpr;

    ctx.save();

    // Create a circular mask for the flashlight beam
    ctx.beginPath();
    ctx.arc(mouseXOnCanvas, mouseYOnCanvas, flashRadius * dpr, 0, Math.PI * 2);
    ctx.clip();

    // Clear the clipped area and redraw with bright text
    ctx.clearRect(
      mouseXOnCanvas - flashRadius * dpr,
      mouseYOnCanvas - flashRadius * dpr,
      flashRadius * 2 * dpr,
      flashRadius * 2 * dpr
    );

    // Create radial gradient for flashlight effect
    const gradient = ctx.createRadialGradient(
      mouseXOnCanvas,
      mouseYOnCanvas,
      0,
      mouseXOnCanvas,
      mouseYOnCanvas,
      flashRadius * dpr
    );

    gradient.addColorStop(0, `rgba(${hexToRgb(textColor)}, ${brightOpacity})`);
    gradient.addColorStop(
      0.3,
      `rgba(${hexToRgb(textColor)}, ${brightOpacity * 0.9})`
    );
    gradient.addColorStop(
      0.7,
      `rgba(${hexToRgb(textColor)}, ${brightOpacity * 0.4})`
    );
    gradient.addColorStop(1, `rgba(${hexToRgb(textColor)}, ${dimOpacity})`);

    ctx.fillStyle = gradient;

    // Add glow effect
    ctx.shadowColor = `rgba(${hexToRgb(textColor)}, 0.8)`;
    ctx.shadowBlur = 15 * dpr;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;

    lines.forEach((line, index) => {
      ctx.fillText(line, startX, initialY + index * lineHeight);
    });

    ctx.restore();
  }, [
    text,
    fontSize,
    fontFamily,
    fontWeight,
    flashRadius,
    dimOpacity,
    brightOpacity,
    textColor,
    isHovering,
    getWrappedLinesAndHeight
  ]);

  const hexToRgb = (hex) => {
    if (hex === "white") return "255, 255, 255";
    if (hex === "black") return "0, 0, 0";
    if (hex.startsWith("rgb")) return hex.match(/\d+/g).join(", ");

    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result
      ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(
          result[3],
          16
        )}`
      : "255, 255, 255";
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const dpr = window.devicePixelRatio || 1;
    const { requiredHeight } = getWrappedLinesAndHeight();

    canvas.width = width * dpr;
    canvas.height = requiredHeight * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${requiredHeight}px`;

    drawText(easedMousePosRef.current);
  }, [width, drawText, getWrappedLinesAndHeight]);

  // Easing animation loop now lives inside the PreciseFlashText component
  useEffect(() => {
    let animationFrameId;

    const animateEasing = () => {
      // Update the eased position using the latest mousePos prop
      easedMousePosRef.current.x += (mousePos.x - easedMousePosRef.current.x) * easedFactor;
      easedMousePosRef.current.y += (mousePos.y - easedMousePosRef.current.y) * easedFactor;

      // Draw the text with the new eased position
      drawText(easedMousePosRef.current);

      // Only request next frame if the mouse is still hovering
      if (isHovering) {
        animationFrameId = requestAnimationFrame(animateEasing);
      }
    };

    if (isHovering) {
      animateEasing();
    } else {
      // Draw a final time to remove the flashlight effect
      drawText(easedMousePosRef.current);
    }

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [mousePos, isHovering, drawText, easedFactor]);


  return (
    <canvas
      ref={canvasRef}
      className={` ${className}`}
      style={{ display: "block" }}
    />
  );
};

// Demo Component - now handles all the mouse tracking
function FlashText() {
  const [mousePos, setMousePos] = useState({ x: -1000, y: -1000 });
  const [isHovering, setIsHovering] = useState(false);
  const containerRef = useRef(null);
  
  // Replaced useMediaQuery with a manual responsive check
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const isMobileNow = window.innerWidth <= 768;
      setIsMobile(isMobileNow);
    };

    // Initial check
    handleResize();

    // Add event listener for window resize
    window.addEventListener('resize', handleResize);

    // Clean up event listener
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const [textWidth, setTextWidth] = useState(600);

  useEffect(() => {
    // Adjust text width based on the isMobile state
    if (isMobile) {
      setTextWidth(300);
    } else {
      setTextWidth(600);
    }
  }, [isMobile]);

  const handleMouseMove = (e) => {
    setMousePos({
      x: e.clientX,
      y: e.clientY,
    });
  };

  const handleMouseEnter = () => {
    setIsHovering(true);
  };

  const handleMouseLeave = () => {
    setIsHovering(false);
    setMousePos({ x: -1000, y: -1000 });
  };


  return (
    <div
      ref={containerRef}
      className="bg-black min-h-screen w-screen p-8 flex flex-col items-center"
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Main Title */}
      <div className="mb-12 text-center h-screen w-full min-h-screen flex justify-start items-center">
        <PreciseFlashText
          text="hello boy what do you want from me just tell no"
          fontSize={isMobile ? 30 : 70} // Responsive font size
          width={textWidth+200}
          flashRadius={isMobile ? 120 : 240} // Responsive flash radius
          dimOpacity={0.15}
          brightOpacity={0.8}
          className="mb-6"
          mousePos={mousePos}
          isHovering={isHovering}
          lineWidth={textWidth}
        />
      </div>
    </div>
  );
}

export default FlashText;
