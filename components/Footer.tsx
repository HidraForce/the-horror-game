'use client';

import { useState, useEffect, useRef } from 'react';

const termsText = `Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.

Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.

Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.`;

const privacyText = `Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt neque porro quisquam est qui dolorem.

Ipsum quia dolor sit amet consectetur adipisci velit sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem ut enim ad minima veniam.

Quis nostrum exercitationem ullam corporis suscipit laboriosam nisi ut aliquid ex ea commodi consequatur quis autem vel eum iure reprehenderit.`;

export default function Footer() {
  const [activeTab, setActiveTab] = useState<'terms' | 'privacy'>('terms');
  const sectionRef = useRef<HTMLDivElement>(null);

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
    <footer ref={sectionRef}>
      {/* Legal Section */}
      <section
        id="amet"
        className="py-24 flex justify-center"
        style={{ background: 'var(--darker)', borderTop: '1px solid rgba(139,0,0,0.2)' }}
      >
        <div className="max-w-4xl mx-auto px-6">
          {/* Header */}
          <div className="section-reveal text-center mb-12">
            <p className="font-mono text-xs tracking-[0.4em] uppercase mb-3" style={{ color: '#8B0000' }}>
              — Legal —
            </p>
            <h2 className="font-horror text-5xl md:text-6xl mb-4" style={{ color: '#E8E0D0', letterSpacing: '0.06em' }}>
              Amet Consect.
            </h2>
            <div className="blood-line mx-auto max-w-xs" />
          </div>

          {/* Tab switcher */}
          <div className="section-reveal flex mb-8" style={{ transitionDelay: '0.1s' }}>
            {(['terms', 'privacy'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className="flex-1 py-3 font-mono text-sm tracking-widest uppercase transition-all duration-300"
                style={{
                  background: activeTab === tab ? '#8B0000' : 'transparent',
                  color: activeTab === tab ? '#E8E0D0' : 'rgba(200,191,168,0.4)',
                  border: '1px solid rgba(139,0,0,0.3)',
                  borderRight: tab === 'terms' ? 'none' : '1px solid rgba(139,0,0,0.3)',
                }}
              >
                {tab === 'terms' ? 'Termos de Uso' : 'Privacidade'}
              </button>
            ))}
          </div>

          {/* Content */}
          <div
            className="section-reveal p-8"
            style={{
              transitionDelay: '0.2s',
              background: 'rgba(10,5,5,0.5)',
              border: '1px solid rgba(139,0,0,0.15)',
              maxHeight: '320px',
              overflowY: 'auto',
            }}
          >
            {(activeTab === 'terms' ? termsText : privacyText)
              .split('\n\n')
              .map((para, i) => (
                <p
                  key={i}
                  className="font-body text-base leading-relaxed mb-4"
                  style={{ color: 'rgba(200,191,168,0.7)' }}
                >
                  {para}
                </p>
              ))}
          </div>

          {/* Accept button */}
          <div className="section-reveal text-center mt-8" style={{ transitionDelay: '0.3s' }}>
            <p className="font-mono text-xs tracking-widest mb-4" style={{ color: 'rgba(200,191,168,0.35)' }}>
              Ao continuar você aceita nossos termos e políticas
            </p>
            <button
              className="font-mono text-sm tracking-widest uppercase px-10 py-3 transition-all duration-300"
              style={{ background: '#8B0000', color: '#E8E0D0' }}
              onMouseEnter={(e) => ((e.currentTarget).style.background = '#CC0000')}
              onMouseLeave={(e) => ((e.currentTarget).style.background = '#8B0000')}
            >
              Aceito e Concordo
            </button>
          </div>
        </div>
      </section>

      {/* Bottom footer bar */}
      <div
        className="py-8 px-6 flex justify-center    "
        style={{ background: 'var(--void)', borderTop: '1px solid rgba(139,0,0,0.1)' }}
      >
        <div className="max-w-7xl mx-auto flex flex-col items-center justify-center gap-6">
          <div className="flex items-center gap-3">
            <span className="font-horror text-xl text-flicker" style={{ color: '#8B0000' }}>
              Lorem Ipsum
            </span>
          </div>

          <p className="font-mono text-xs tracking-widest" style={{ color: 'rgba(200,191,168,0.25)' }}>
            © {new Date().getFullYear()} Lorem Ipsum Studios. Todos os direitos reservados.
          </p>

          <div className="flex gap-6 ">
            {['Twitter', 'Discord', 'Steam'].map((platform) => (
              <a
                key={platform}
                href="#"
                className="font-mono text-xs tracking-widest uppercase transition-colors duration-300"
                style={{ color: 'rgba(200,191,168,0.3)' }}
                onMouseEnter={(e) => ((e.currentTarget).style.color = '#8B0000')}
                onMouseLeave={(e) => ((e.currentTarget).style.color = 'rgba(200,191,168,0.3)')}
              >
                {platform}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}