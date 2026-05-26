'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';

export default function Hero() {
  const [mounted, setMounted] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const heroRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouse);
    return () => window.removeEventListener('mousemove', handleMouse);
  }, []);

  const parallaxX = mounted ? (mousePos.x / window.innerWidth - 0.5) * 20 : 0;
  const parallaxY = mounted ? (mousePos.y / window.innerHeight - 0.5) * 20 : 0;

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ background: 'var(--void)' }}
    >
      {/* Animated background vignette */}
      <div
        className="absolute inset-0 animate-breathe"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(30,0,0,0.6) 0%, rgba(5,5,5,1) 70%)',
        }}
      />

      {/* Blood drip lines */}
      {mounted && [15, 30, 50, 65, 80].map((left, i) => (
        <div
          key={i}
          className="absolute top-0 w-px"
          style={{
            left: `${left}%`,
            height: `${30 + i * 10}%`,
            background: `linear-gradient(to bottom, rgba(139,0,0,0.6), transparent)`,
            animation: `bloodDrip ${4 + i}s ease-in ${i * 0.8}s infinite`,
          }}
        />
      ))}

      {/* Scanline effect */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'repeating-linear-gradient(0deg, rgba(0,0,0,0.03) 0px, rgba(0,0,0,0.03) 1px, transparent 1px, transparent 4px)',
        }}
      />

      {/* Parallax eye / orb */}
      {mounted && (
        <div
          className="absolute pointer-events-none"
          style={{
            top: '50%',
            left: '50%',
            transform: `translate(calc(-50% + ${parallaxX * 0.3}px), calc(-50% + ${parallaxY * 0.3}px))`,
            width: '600px',
            height: '600px',
            background: 'radial-gradient(circle, rgba(80,0,0,0.15) 0%, transparent 70%)',
            borderRadius: '50%',
            transition: 'transform 0.1s ease-out',
          }}
        />
      )}

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Pre-title */}
        <p
          className="font-mono text-xs tracking-[0.5em] uppercase mb-6 animate-fadeInUp"
          style={{
            color: '#8B0000',
            animationDelay: '0.2s',
            opacity: 0,
            animationFillMode: 'forwards',
          }}
        >
          ▸ Lorem ipsum dolor sit amet
        </p>

        {/* Main Title */}
        <h1
          className="font-horror text-glitch mb-4"
          style={{
            fontSize: 'clamp(4rem, 12vw, 10rem)',
            lineHeight: '0.9',
            color: '#E8E0D0',
            letterSpacing: '0.05em',
            opacity: 0,
            animation: 'fadeInUp 0.8s ease 0.4s forwards, glitchText 8s 2s infinite',
          }}
        >
          LOREM
        </h1>
        <h1
          className="font-horror mb-2"
          style={{
            fontSize: 'clamp(4rem, 12vw, 10rem)',
            lineHeight: '0.9',
            color: '#8B0000',
            letterSpacing: '0.05em',
            textShadow: '0 0 40px rgba(139,0,0,0.5)',
            opacity: 0,
            animation: 'fadeInUp 0.8s ease 0.6s forwards',
          }}
        >
          IPSUM
        </h1>

        {/* Divider */}
        <div className="blood-line my-8 mx-auto max-w-xs" style={{ opacity: 0, animation: 'fadeInUp 0.8s ease 0.8s forwards' }} />

        {/* Subtitle */}
        <p
          className="font-body text-xl md:text-2xl max-w-2xl mx-auto mb-10 italic"
          style={{
            color: '#C8BFA8',
            lineHeight: '1.7',
            opacity: 0,
            animation: 'fadeInUp 0.8s ease 1s forwards',
          }}
        >
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi.
          Praesent tincidunt, dui vel varius blandit, velit lorem varius nisl.
        </p>

        {/* CTA Buttons */}
        <div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          style={{ opacity: 0, animation: 'fadeInUp 0.8s ease 1.2s forwards' }}
        >
          <button
            className="font-mono text-sm tracking-widest uppercase px-10 py-4 transition-all duration-300 animate-pulse-blood"
            style={{
              background: '#8B0000',
              color: '#E8E0D0',
              border: '1px solid #8B0000',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget).style.background = '#CC0000';
              (e.currentTarget).style.transform = 'scale(1.03)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget).style.background = '#8B0000';
              (e.currentTarget).style.transform = 'scale(1)';
            }}
          >
            ▸ Jogar Agora
          </button>
          <button
            className="font-mono text-sm tracking-widest uppercase px-10 py-4 transition-all duration-300"
            style={{
              background: 'transparent',
              color: '#C8BFA8',
              border: '1px solid rgba(200,191,168,0.3)',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget).style.borderColor = '#8B0000';
              (e.currentTarget).style.color = '#CC0000';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget).style.borderColor = 'rgba(200,191,168,0.3)';
              (e.currentTarget).style.color = '#C8BFA8';
            }}
          >
            Ver Trailer
          </button>
        </div>

        {/* Scroll indicator */}
        <div
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          style={{ opacity: 0, animation: 'fadeInUp 0.8s ease 1.6s forwards' }}
        >
          <span className="font-mono text-xs tracking-widest" style={{ color: 'rgba(139,0,0,0.6)' }}>SCROLL</span>
          <div
            className="w-px h-12"
            style={{
              background: 'linear-gradient(to bottom, rgba(139,0,0,0.6), transparent)',
              animation: 'bloodDrip 2s ease-in-out infinite',
            }}
          />
        </div>
      </div>

      {/* Bottom image placeholder */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-2xl"
        style={{
          height: '40vh',
          background: 'linear-gradient(to top, rgba(5,5,5,0) 0%, transparent 100%)',
        }}
      >
        {/* USER: Adicione sua imagem aqui substituindo este div */}
        <div
          className="w-full h-full flex items-end justify-center pb-20"
          style={{
            background: 'linear-gradient(to top, rgba(139,0,0,0.05), transparent)',
            borderTop: 'none',
          }}
        >
          <div
            className="w-80 h-64 flex items-center justify-center font-mono text-xs tracking-widest"
            style={{
              border: '1px dashed rgba(139,0,0,0.3)',
              color: 'rgba(139,0,0,0.4)',
            }}
          >
            [ SUA IMAGEM AQUI ]
          </div>
        </div>
      </div>
    </section>
  );
}