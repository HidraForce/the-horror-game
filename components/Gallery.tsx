'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

// Use actual images from public/images
const galleryItems = [
  { id: 1, label: 'Cena 1', size: 'large', src: '/images/oyasumi-gallery-horror-1.webp' },
  { id: 2, label: 'Cena 2', size: 'small', src: '/images/oyasumi-gallery-horror-2.webp' },
  { id: 3, label: 'Cena 3', size: 'small', src: '/images/oyasumi-gallery-horror-3.webp' },
  { id: 4, label: 'Cena 4', size: 'small', src: '/images/oyasumi-gallery-horror-4.webp' },
  { id: 5, label: 'Cena 5', size: 'small', src: '/images/oyasumi-gallery-horror-5.webp' },
  { id: 6, label: 'Cena 6', size: 'large', src: '/images/oyasumi-gallery-horror-6.webp' },
];

export default function Gallery() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<number | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        });
      },
      { threshold: 0.1 }
    );
    const reveals = sectionRef.current?.querySelectorAll('.section-reveal');
    reveals?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="galeria"
      className="relative top-8 py-32 overflow-hidden flex justify-center"
      style={{ background: 'var(--void)' }}
    >
      {/* Top border decoration */}
      <div className="blood-line mb-0" />

      {/* Background texture streaks */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'repeating-linear-gradient(45deg, rgba(139,0,0,0.01) 0px, rgba(139,0,0,0.01) 1px, transparent 1px, transparent 40px)',
        }}
      />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="section-reveal mb-16 text-center">
          <p className="font-mono text-xs tracking-[0.4em] uppercase mb-3" style={{ color: '#8B0000' }}>
            — Galeria —
          </p>
          <h2 className="font-horror text-6xl md:text-7xl" style={{ color: '#E8E0D0', letterSpacing: '0.06em' }}>
            Galeria OYASUMI
          </h2>
          <p className="font-body text-lg italic mt-4" style={{ color: 'rgba(200,191,168,0.6)' }}>
            Vislumbres da atmosfera, do som e da arte que compõem a experiência de terror da OYASUMI.
          </p>
          <div className="blood-line mt-6 mx-auto max-w-xs" />
        </div>

        {/* Asymmetric gallery grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {galleryItems.map((item, i) => (
            <div
              key={item.id}
              className="section-reveal group relative cursor-pointer overflow-hidden"
              style={{
                transitionDelay: `${i * 0.08}s`,
                aspectRatio: item.size === 'large' ? '4/5' : '1/1',
                gridRow: item.size === 'large' ? 'span 2' : 'span 1',
                border: '1px solid rgba(139,0,0,0.15)',
              }}
              onClick={() => setSelected(item.id)}
            >
              <div className="w-full h-full transition-transform duration-500 group-hover:scale-105 relative" style={{ minHeight: '200px' }}>
                <Image src={item.src} alt={item.label} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" style={{ objectFit: 'cover' }} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              </div>

              {/* Hover overlay */}
              <div
                className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: 'rgba(80,0,0,0.75)', backdropFilter: 'blur(2px)' }}
              >
                <div className="font-horror text-2xl mb-2" style={{ color: '#E8E0D0' }}>{item.label}</div>
                <div className="font-mono text-xs tracking-widest uppercase" style={{ color: 'rgba(232,224,208,0.6)' }}>
                  Ver Detalhes ↗
                </div>
              </div>

              {/* Bottom label */}
              <div
                className="absolute bottom-0 left-0 right-0 p-3"
                style={{
                  background: 'linear-gradient(to top, rgba(5,5,5,0.9), transparent)',
                }}
              >
                <span className="font-mono text-xs tracking-widest uppercase" style={{ color: 'rgba(200,191,168,0.5)' }}>
                  {item.label}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Load more */}
        <div className="section-reveal text-center mt-12" style={{ transitionDelay: '0.4s' }}>
          <button
            className="font-mono text-sm tracking-widest uppercase px-12 py-4 transition-all duration-300"
            style={{
              border: '1px solid rgba(139,0,0,0.3)',
              color: 'rgba(200,191,168,0.5)',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget).style.borderColor = '#8B0000';
              (e.currentTarget).style.color = '#CC0000';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget).style.borderColor = 'rgba(139,0,0,0.3)';
              (e.currentTarget).style.color = 'rgba(200,191,168,0.5)';
            }}
          >
            Ver Mais
          </button>
        </div>
      </div>

      {/* Lightbox */}
      {selected !== null && (() => {
        const selectedItem = galleryItems.find((item) => item.id === selected);
        return (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-6"
            style={{ background: 'rgba(0,0,0,0.95)', backdropFilter: 'blur(8px)' }}
            onClick={() => setSelected(null)}
          >
            <div
              className="relative w-full max-w-4xl"
              style={{ border: '1px solid rgba(139,0,0,0.3)' }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative w-full" style={{ aspectRatio: '16/9', overflow: 'hidden' }}>
                {selectedItem && (
                  <Image
                    src={selectedItem.src}
                    alt={selectedItem.label}
                    fill
                    sizes="100vw"
                    style={{ objectFit: 'cover' }}
                    priority
                  />
                )}
              </div>
              {selectedItem && (
                <div className="bg-black/70 px-6 py-4">
                  <p className="font-horror text-xl" style={{ color: '#E8E0D0' }}>
                    {selectedItem.label}
                  </p>
                </div>
              )}
              <button
                className="absolute top-4 right-4 font-mono text-sm px-4 py-2 bg-black/70 border border-red-900"
                style={{ color: '#8B0000' }}
                onClick={() => setSelected(null)}
              >
                ✕ FECHAR
              </button>
            </div>
          </div>
        );
      })()}
    </section>
  );
}