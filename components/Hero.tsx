'use client';

import Image from 'next/image';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';

export default function Hero() {
  const [mounted, setMounted] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [showJumpscare, setShowJumpscare] = useState(false);
  const [jumpscareLabel, setJumpscareLabel] = useState<'play' | 'trailer'>('play');
  const heroRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
      className="relative min-h-[calc(100vh-4rem)] pt-20 flex flex-col items-center justify-center overflow-hidden"
      style={{ background: 'var(--void)' }}
    >
      {/* Animated background vignette */}
      <div
        className="absolute inset-0 animate-breathe"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(50,0,0,0.85) 0%, rgba(5,5,5,1) 55%)',
          mixBlendMode: 'screen',
        }}
      />

      {/* Blood drip lines */}
      {mounted && [12, 28, 44, 60, 76].map((left, i) => (
        <div
          key={i}
          className="absolute top-0 w-px"
          style={{
            left: `${left}%`,
            height: `${35 + i * 12}%`,
            background: `linear-gradient(to bottom, rgba(200,0,0,0.75), transparent)`,
            animation: `bloodDrip ${3.6 + i * 0.7}s ease-in ${i * 0.7}s infinite`,
          }}
        />
      ))}

      {/* Scanline effect */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'repeating-linear-gradient(0deg, rgba(139,0,0,0.06) 0px, rgba(139,0,0,0.06) 1px, transparent 1px, transparent 4px)',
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
            background: 'radial-gradient(circle, rgba(160,0,0,0.25) 0%, transparent 70%)',
            borderRadius: '50%',
            boxShadow: '0 0 120px rgba(160,0,0,0.35)',
            transition: 'transform 0.1s ease-out',
          }}
        />
      )}

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto justify-items-center">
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
          ▸ OYASUMI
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
          OD
        </h1>
        <h1
          className="font-horror mb-2"
          style={{
            fontSize: 'clamp(2rem, 6vw, 3rem)',
            lineHeight: '1.1',
            color: '#8B0000',
            letterSpacing: '0.05em',
            textShadow: '0 0 40px rgba(139,0,0,0.5)',
            opacity: 0,
            animation: 'fadeInUp 0.8s ease 0.6s forwards',
          }}
        >
          Experiência sonora. Terror psicológico. Identidade visual única.
        </h1>

        <p
          className="font-body text-xl md:text-2xl max-w-2xl mx-auto mb-10 italic text-center"
          style={{
            color: '#C8BFA8',
            lineHeight: '1.7',
            opacity: 0,
            animation: 'fadeInUp 0.8s ease 1s forwards',
          }}
        >
          OYASUMI constrói um terror alternativo que vive no silêncio, na imagem e na memória emocional do jogador.
        </p>

        <div
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl mx-auto mb-10 justify-center items-center"
          style={{ opacity: 0, animation: 'fadeInUp 0.8s ease 1.15s forwards' }}
        >
          {['Medo Psicológico', 'Atmosfera Contínua', 'Memória Visual'].map((item) => (
            <div key={item} className="font-mono text-xs uppercase tracking-[0.3em] border border-red-900/30 px-4 py-3">
              <p style={{ color: '#CC0000' }}>{item}</p>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="blood-line my-8 mx-auto max-w-xs" style={{ opacity: 0, animation: 'fadeInUp 0.8s ease 0.8s forwards' }} />

        {/* Subtitle */}
        <p
          className="font-body text-xl md:text-2xl max-w-2xl mx-auto mb-10 italic text-center"
          style={{
            color: '#C8BFA8',
            lineHeight: '1.7',
            opacity: 0,
            animation: 'fadeInUp 0.8s ease 1s forwards',
          }}
        >
          OD explora o horror como sensação, não como espetáculo. Cada elemento foi pensado para amplificar a paranoia, o silêncio e a presença constante de algo obscuro além do campo de visão.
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
            onClick={() => {
              setJumpscareLabel('play');
              setShowJumpscare(true);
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
            onClick={() => {
              setJumpscareLabel('trailer');
              setShowJumpscare(true);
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

      {showJumpscare && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 px-4"
          onClick={() => setShowJumpscare(false)}
        >
          <div
            className="relative w-full max-w-3xl mx-auto border border-red-900 shadow-[0_0_80px_rgba(204,0,0,0.7)]"
            style={{ aspectRatio: '16/9', overflow: 'hidden' }}
          >
            {jumpscareLabel === 'trailer' ? (
              <iframe
                width="100%"
                height="100%"
                src="https://www.youtube.com/embed/eHCqxLtwy5g"
                title="OYASUMI Trailer"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                style={{ border: 'none' }}
              />
            ) : (
              <Image
                src="/images/oyasumi-hero-banner.webp"
                alt="Jumpscare do jogo"
                fill
                sizes="(max-width: 768px) 100vw, 768px"
                style={{ objectFit: 'cover' }}
              />
            )}
            <div
              className="absolute inset-0 bg-linear-to-t from-black/70 via-transparent to-black/90"
            />
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center px-4">
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-red-200 mb-3">
                {jumpscareLabel === 'play' ? 'Jogar Agora' : 'Ver Trailer'}
              </p>
              <h2 className="font-horror text-4xl text-white uppercase tracking-[0.08em]">
                {jumpscareLabel === 'play' ? 'ABRA OS OLHOS' : 'PREPARE-SE'}
              </h2>
            </div>
            <button
              className="absolute top-4 right-4 font-mono text-xs uppercase tracking-[0.3em] px-4 py-2 bg-black/70 border border-red-900 text-red-200"
              onClick={(e) => {
                e.stopPropagation();
                setShowJumpscare(false);
              }}
            >
              FECHAR
            </button>
          </div>
        </div>
      )}
    </section>
  );
}