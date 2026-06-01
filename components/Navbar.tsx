'use client';

import { useState, useEffect } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = ['Sobre', 'Galeria', 'Leis', 'Contato'];

  return (
    <nav
      className="fixed top-0 left-0 w-full z-50 transition-all duration-500"
      style={{
        background: scrolled
          ? 'rgba(5,5,5,0.97)'
          : 'transparent',
        borderBottom: scrolled ? '1px solid rgba(139,0,0,0.3)' : 'none',
        backdropFilter: scrolled ? 'blur(10px)' : 'none',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div
            className="w-8 h-8 relative"
            style={{ animation: 'rotateSlow 12s linear infinite' }}
          >
            <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <polygon points="16,2 19,12 30,12 21,18 24,30 16,23 8,30 11,18 2,12 13,12" fill="none" stroke="#8B0000" strokeWidth="1.5"/>
              <circle cx="16" cy="16" r="3" fill="#8B0000"/>
            </svg>
          </div>
          <span
            className="font-horror text-2xl tracking-widest text-flicker"
            style={{ color: '#CC0000', letterSpacing: '0.12em' }}
          >
            OYASUMI
          </span>
        </div>

        {/* Desktop Links */}
        <ul className="hidden md:flex gap-10 items-center">
          {links.map((link) => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase()}`}
                className="font-mono text-sm tracking-widest uppercase transition-all duration-300"
                style={{ color: '#C8BFA8' }}
                onMouseEnter={(e) => {
                  (e.target as HTMLElement).style.color = '#CC0000';
                  (e.target as HTMLElement).style.textShadow = '0 0 8px rgba(204,0,0,0.5)';
                }}
                onMouseLeave={(e) => {
                  (e.target as HTMLElement).style.color = '#C8BFA8';
                  (e.target as HTMLElement).style.textShadow = 'none';
                }}
              >
                {link}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a
          href="#lorem"
          className="hidden md:block font-mono text-xs tracking-widest uppercase px-6 py-2 border transition-all duration-300"
          style={{
            borderColor: '#8B0000',
            color: '#CC0000',
          }}
          onMouseEnter={(e) => {
            const el = e.currentTarget;
            el.style.background = '#8B0000';
            el.style.color = '#E8E0D0';
            el.style.boxShadow = '0 0 20px rgba(139,0,0,0.4)';
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget;
            el.style.background = 'transparent';
            el.style.color = '#CC0000';
            el.style.boxShadow = 'none';
          }}
        >
          Jogar Agora
        </a>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 cursor-pointer"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="block w-6 h-0.5 transition-all duration-300"
              style={{ background: '#8B0000' }}
            />
          ))}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          className="md:hidden px-6 pb-6"
          style={{ background: 'rgba(5,5,5,0.98)', borderTop: '1px solid rgba(139,0,0,0.2)' }}
        >
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="block py-3 font-mono text-sm tracking-widest uppercase"
              style={{ color: '#C8BFA8', borderBottom: '1px solid rgba(139,0,0,0.1)' }}
              onClick={() => setMenuOpen(false)}
            >
              {link}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}