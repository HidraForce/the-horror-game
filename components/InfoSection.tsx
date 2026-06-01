"use client";

import Image from 'next/image';
import { useEffect, useRef } from 'react';

const features = [
  { icon: '☠', label: 'Terror Psicológico', desc: 'Atmosfera construída em sugestão, sonhos ruins e presença invisível para amplificar o perigo.' },
  { icon: '👁', label: 'Identidade Visual', desc: 'Estética indie contemporânea aliada a texturas sombrias, tipografia precisa e arte conceitual forte.' },
  { icon: '🩸', label: 'Som Imersivo', desc: 'Produção fonográfica e ambientação acústica criam tensão silenciosa e memorável.' },
];

export default function InfoSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.15 }
    );

    const reveals = sectionRef.current?.querySelectorAll('.section-reveal');
    reveals?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="sobre"
      className="relative py-32 overflow-hidden flex justify-center"
      style={{ background: 'var(--dark)' }}
    >
      {/* Background decoration */}
      <div
        className="absolute top-0 right-0 w-96 h-96 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(80,0,0,0.12) 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute bottom-0 left-0 w-64 h-64 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(80,0,0,0.08) 0%, transparent 70%)',
        }}
      />

      {/* Vertical text decoration */}
      <div
        className="absolute left-8 top-1/2 -translate-y-1/2 font-mono text-xs tracking-[0.5em] uppercase hidden lg:block"
        style={{
          color: 'rgba(139,0,0,0.2)',
          writingMode: 'vertical-rl',
          textOrientation: 'mixed',
        }}
      >
        Terror Alternativo OYASUMI
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className="section-reveal mb-16 text-center">
          <p className="font-mono text-xs tracking-[0.4em] uppercase mb-3" style={{ color: '#8B0000' }}>
            — Sobre —
          </p>
          <h2 className="font-horror text-5xl md:text-6xl" style={{ color: '#E8E0D0', letterSpacing: '0.06em' }}>
            A OYASUMI
          </h2>
          <div className="blood-line mt-6 mx-auto max-w-xs" />
        </div>

        {/* Main content: text + image side by side */}
        <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
          {/* Text side */}
          <div className="section-reveal" style={{ transitionDelay: '0.1s' }}>
            <p className="font-body text-lg leading-relaxed mb-6" style={{ color: '#C8BFA8' }}>
              A OYASUMI acredita que o terror deve ser uma experiência sensorial completa: som, imagem, silêncio e identidade.
            </p>

            <p className="font-body text-lg leading-relaxed mb-6" style={{ color: '#C8BFA8' }}>
              Nosso trabalho explora o vazio, a melancolia e o medo psicológico para criar uma sensação de isolamento que dura.
            </p>

            <p className="font-body text-lg leading-relaxed mb-6" style={{ color: '#C8BFA8' }}>
              Não buscamos monstros pop; buscamos uma atmosfera que enraize o horror na mente do jogador.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {[
                { title: 'Atmósfera', text: 'Ambientes tensos e silenciosos que crescem em cada passo.' },
                { title: 'Identidade', text: 'Imagens, som e narrativa alinhados para uma voz única.' },
                { title: 'Memória', text: 'Experiências que permanecem no jogador mesmo após sair do jogo.' },
                { title: 'Som', text: 'Produção acústica e ambiência sonhadora para amplificar o desconforto.' },
              ].map((item) => (
                <div key={item.title} className="rounded border border-red-900/30 p-5 bg-black/40">
                  <h3 className="font-horror text-2xl mb-2" style={{ color: '#E8E0D0', letterSpacing: '0.05em' }}>{item.title}</h3>
                  <p className="font-body text-sm leading-relaxed" style={{ color: 'rgba(200,191,168,0.8)' }}>{item.text}</p>
                </div>
              ))}
            </div>

            <p className="font-body text-lg leading-relaxed mb-6" style={{ color: '#C8BFA8' }}>
              As 3 leis mais fortes que guiamos são: Percepção, Foco e Singularidade — pilares para um terror que vende emoção.
            </p>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-6">
              {[
                { value: '∞', label: 'Medo' },
                { value: 'XIII', label: 'Imersão' },
                { value: '666', label: 'Atmosfera' },
              ].map(({ value, label }) => (
                <div key={label} className="text-center" style={{ borderTop: '1px solid rgba(139,0,0,0.3)', paddingTop: '1rem' }}>
                  <div className="font-horror text-4xl" style={{ color: '#CC0000' }}>{value}</div>
                  <div className="font-mono text-xs tracking-widest uppercase mt-1" style={{ color: 'rgba(200,191,168,0.5)' }}>{label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Image side */}
          <div className="section-reveal" style={{ transitionDelay: '0.25s' }}>
            <div className="relative w-full aspect-[4/5] overflow-hidden border border-red-900/25 bg-black/60">
              <Image
                src={'/images/oyasumi-about-art.webp'}
                alt="Sobre OYASUMI"
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                style={{ objectFit: 'contain', objectPosition: 'center center' }}
              />
            </div>
          </div>
        </div>

        {/* Feature cards */}
        <div className="section-reveal mb-8 text-center">
          <p className="font-mono text-xs tracking-[0.4em] uppercase mb-3" style={{ color: '#8B0000' }}>
            — Pilares —
          </p>
          <h3 className="font-horror text-4xl" style={{ color: '#E8E0D0', letterSpacing: '0.06em' }}>
            O que faz a OYASUMI diferente
          </h3>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {features.map(({ icon, label, desc }, i) => (
            <div
              key={label}
              className="section-reveal group p-6 transition-all duration-400"
              style={{
                transitionDelay: `${0.1 + i * 0.1}s`,
                border: '1px solid rgba(139,0,0,0.15)',
                background: 'rgba(15,5,5,0.6)',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget).style.borderColor = 'rgba(139,0,0,0.5)';
                (e.currentTarget).style.background = 'rgba(30,5,5,0.6)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget).style.borderColor = 'rgba(139,0,0,0.15)';
                (e.currentTarget).style.background = 'rgba(15,5,5,0.6)';
              }}
            >
              <div className="text-4xl mb-4" role="img" aria-label={label}>{icon}</div>
              <h3 className="font-horror text-2xl mb-3" style={{ color: '#E8E0D0', letterSpacing: '0.05em' }}>{label}</h3>
              <p className="font-body text-base leading-relaxed" style={{ color: 'rgba(200,191,168,0.7)' }}>{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}