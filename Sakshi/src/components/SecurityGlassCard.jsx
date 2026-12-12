import React, { useState } from 'react';

export default function SecurityGlassCard({
  children,
  accent = '#00f0ff',
  className = '',
  tiltIntensity = 8,
  style,
  onClick,
  ...rest
}) {
  const [pointer, setPointer] = useState({ x: 50, y: 50, rx: 0, ry: 0, active: false });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    const ry = ((px - 50) / 50) * tiltIntensity;
    const rx = ((50 - py) / 50) * tiltIntensity;
    setPointer({ x: px, y: py, rx, ry, active: true });
  };

  const handleMouseLeave = () => {
    setPointer({ x: 50, y: 50, rx: 0, ry: 0, active: false });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{
        ...style,
        transform: pointer.active
          ? `perspective(1000px) rotateX(${pointer.rx}deg) rotateY(${pointer.ry}deg)`
          : 'perspective(1000px) rotateX(0deg) rotateY(0deg)'
      }}
      className={`relative overflow-hidden backdrop-blur-xl transition-transform duration-200 will-change-transform ${className}`}
      {...rest}
    >
      {/* Cursor-Following Radial Security Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: pointer.active ? 1 : 0,
          background: `radial-gradient(280px circle at ${pointer.x}% ${pointer.y}%, ${accent}24, transparent 70%)`
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
