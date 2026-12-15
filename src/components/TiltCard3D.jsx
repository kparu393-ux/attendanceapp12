import React, { useState } from 'react';

export default function TiltCard3D({ children, className = '' }) {
  const [transform, setTransform] = useState('rotateX(0deg) rotateY(0deg)');

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateY = ((x / rect.width) - 0.5) * 14;
    const rotateX = ((y / rect.height) - 0.5) * -14;
    setTransform(`rotateX(${rotateX.toFixed(1)}deg) rotateY(${rotateY.toFixed(1)}deg)`);
  };

  const handleMouseLeave = () => {
    setTransform('rotateX(0deg) rotateY(0deg)');
  };

  return (
    <div className="tilt-wrapper" onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}>
      <div className={`glass-card tilt-inner ${className}`} style={{ transform }}>
        {children}
      </div>
    </div>
  );
}
