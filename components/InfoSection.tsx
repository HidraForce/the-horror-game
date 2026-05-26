'use client';

import { useEffect, useRef } from 'react';

const features = [
  { icon: '☠', label: 'Lorem Ipsum', desc: 'Dolor sit amet consectetur adipiscing elit sed do eiusmod tempor.' },
  { icon: '👁', label: 'Dolor Sit', desc: 'Ut labore et dolore magna aliqua enim ad minim veniam quis.' },
  { icon: '🩸', label: 'Amet Elit', desc: 'Nostrud exercitation ullamco laboris nisi ut aliquip commodo.' },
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
      id="ipsum"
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
        Lorem Ipsum Dolor Sit Amet
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className="section-reveal mb-16 text-center">
          <p className="font-mono text-xs tracking-[0.4em] uppercase mb-3" style={{ color: '#8B0000' }}>
            — Sobre o Jogo —
          </p>
          <h2 className="font-horror text-6xl md:text-7xl" style={{ color: '#E8E0D0', letterSpacing: '0.06em' }}>
            Lorem Ipsum
          </h2>
          <div className="blood-line mt-6 mx-auto max-w-xs" />
        </div>

        {/* Main content: text + image side by side */}
        <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
          {/* Text side */}
          <div className="section-reveal" style={{ transitionDelay: '0.1s' }}>
            <p
              className="font-body text-xl italic mb-6 leading-relaxed"
              style={{ color: '#C8BFA8', borderLeft: '2px solid #8B0000', paddingLeft: '1.5rem' }}
            >
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
              incididunt ut labore et dolore magna aliqua."
            </p>
            <p className="font-body text-lg leading-relaxed mb-6" style={{ color: 'rgba(200,191,168,0.8)' }}>
              Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip
              ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit
              esse cillum dolore eu fugiat nulla pariatur.
            </p>
            <p className="font-body text-lg leading-relaxed mb-10" style={{ color: 'rgba(200,191,168,0.8)' }}>
              Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt
              mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit
              voluptatem accusantium doloremque laudantium.
            </p>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-6">
              {[
                { value: '∞', label: 'Lorem' },
                { value: 'XIII', label: 'Ipsum' },
                { value: '666', label: 'Dolor' },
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
            {/* USER: Substitua este placeholder pela sua imagem usando <Image> do Next.js */}
            <div
              className="relative w-full aspect-[4/5] flex items-center justify-center"
              style={{
                border: '1px solid rgba(139,0,0,0.25)',
                background: 'linear-gradient(135deg, rgba(20,5,5,0.8), rgba(10,0,0,0.9))',
              }}
            >
              {/* Corner decorations */}
              {['top-0 left-0', 'top-0 right-0', 'bottom-0 left-0', 'bottom-0 right-0'].map((pos, i) => (
                <div
                  key={i}
                  className={`absolute ${pos} w-8 h-8`}
                  style={{
                    borderTop: i < 2 ? '2px solid #8B0000' : 'none',
                    borderBottom: i >= 2 ? '2px solid #8B0000' : 'none',
                    borderLeft: i % 2 === 0 ? '2px solid #8B0000' : 'none',
                    borderRight: i % 2 === 1 ? '2px solid #8B0000' : 'none',
                  }}
                />
              ))}

              <div className="text-center">
                <div className="font-mono text-xs tracking-widest mb-3" style={{ color: 'rgba(139,0,0,0.4)' }}>
                  [ SUA IMAGEM AQUI ]
                </div>
                <div className="font-mono text-xs" style={{ color: 'rgba(139,0,0,0.2)' }}>
                  Recomendado: 800×1000px
                </div>
              </div>

              {/* Overlay gradient */}
              <div
                className="absolute bottom-0 left-0 right-0 h-1/3"
                style={{ background: 'linear-gradient(to top, rgba(10,10,10,0.8), transparent)' }}
              />
            </div>
          </div>
        </div>

        {/* Feature cards */}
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
              <div className="text-3xl mb-4">{icon}</div>
              <h3 className="font-horror text-2xl mb-3" style={{ color: '#E8E0D0', letterSpacing: '0.05em' }}>{label}</h3>
              <p className="font-body text-base leading-relaxed" style={{ color: 'rgba(200,191,168,0.7)' }}>{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}