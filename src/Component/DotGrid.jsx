// src/Component/FirstSession/DotGrid.jsx
import React, { useEffect, useRef } from 'react';

const DotGrid = ({
  dotSize = 10,
  gap = 15,
  baseColor = "#5227FF",
  activeColor = "#FF5733",
  proximity = 120,
  shockRadius = 250,
  shockStrength = 5,
  resistance = 750,
  returnDuration = 1.5
}) => {
  const containerRef = useRef(null);

  useEffect(() => {
    // Logic for handling the dot grid interaction can go here
    const handleMouseMove = (e) => {
      const dots = containerRef.current.querySelectorAll('.dot');
      dots.forEach(dot => {
        const distance = Math.hypot(
          dot.offsetLeft - e.clientX,
          dot.offsetTop - e.clientY
        );

        if (distance < proximity) {
          const strength = Math.max(0, shockStrength - (distance / shockRadius) * shockStrength);
          dot.style.transform = `translate(${strength}px, ${strength}px)`;
        } else {
          dot.style.transform = 'translate(0, 0)';
        }
      });
    };

    containerRef.current.addEventListener('mousemove', handleMouseMove);

    return () => {
      containerRef.current.removeEventListener('mousemove', handleMouseMove);
    };
  }, [proximity, shockRadius, shockStrength]);

  const renderDots = () => {
    const rows = Math.floor(window.innerHeight / (dotSize + gap));
    const cols = Math.floor(window.innerWidth / (dotSize + gap));
    const dots = [];

    for (let i = 0; i < rows; i++) {
      for (let j = 0; j < cols; j++) {
        dots.push(
          <div
            key={`${i}-${j}`}
            className="dot"
            style={{
              width: dotSize,
              height: dotSize,
              backgroundColor: baseColor,
              position: 'absolute',
              top: i * (dotSize + gap),
              left: j * (dotSize + gap),
              borderRadius: '50%',
              transition: `all ${returnDuration}s ease-out`
            }}
          ></div>
        );
      }
    }

    return dots;
  };

  return (
    <div
      ref={containerRef}
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
      }}
    >
      {renderDots()}
    </div>
  );
};

export default DotGrid;
