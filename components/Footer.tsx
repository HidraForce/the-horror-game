'use client';

import { useState, useEffect, useRef } from 'react';

const termsText = `1. Lei da Liderança\n\n“É melhor ser o primeiro do que ser o melhor.”\n\nNos games: quem cria ou populariza um gênero ganha vantagem enorme.\n\n2. Lei da Categoria\n\n“Se não puder ser o primeiro, crie uma categoria.”\n\nNos games: muitos estúdios vencem criando subgêneros como o soulslike.\n\n3. Lei da Mente\n\n“É melhor ser o primeiro na mente.”\n\nNos games: o jogo mais lembrado nem sempre é o melhor tecnicamente.\n\n4. Lei da Percepção\n\n“Marketing é percepção.”\n\nNos games: hype, comunidade, identidade e sensação social vendem mais do que gráficos.\n\n5. Lei do Foco\n\n“Uma marca deve possuir uma palavra.”\n\nNos games: grandes franquias dominam uma ideia clara.\n\n6. Lei da Exclusividade\n\n“Duas marcas não dominam a mesma ideia.”\n\nNos games: copiar uma marca estabelecida costuma falhar.\n\n7. Lei da Escada\n\n“Cada posição exige estratégia.”\n\nNos games: líderes mantêm comunidade; indies se especializam.\n\n8. Lei da Dualidade\n\n“Mercados viram disputa entre dois.”\n\nNos games: consoles e gêneros acabam sendo duelos entre poucas opções.\n\n9. Lei do Oposto\n\n“O desafiante precisa ser diferente.”\n\nNos games: a alternativa vence quando não tenta ser igual.\n\n10. Lei da Divisão\n\n“Os gêneros se dividem.”\n\nNos games: RPGs geram JRPG, soulslike, roguelike e MMORPG.`;

const privacyText = `11. Lei da Perspectiva\n\n“Resultados aparecem no longo prazo.”\n\nNos games: reputação e comunidade duram mais do que lançamentos instantâneos.\n\n12. Lei da Extensão de Linha\n\n“Expandir demais enfraquece.”\n\nNos games: franquias perdem identidade ao tentar agradar todos.\n\n13. Lei do Sacrifício\n\n“É preciso abrir mão.”\n\nNos games: foco profundo é mais forte que tentar ser tudo.\n\n14. Lei dos Atributos\n\n“Existe um atributo oposto.”\n\nNos games: se um título é hardcore, outro domina a acessibilidade.\n\n15. Lei da Sinceridade\n\n“Assumir defeitos gera confiança.”\n\nNos games: transparência fortalece comunidade.\n\n16. Lei da Singularidade\n\n“Uma ação muda tudo.”\n\nNos games: uma ideia simples pode transformar um jogo inteiro.\n\n17. Lei da Imprevisibilidade\n\n“Ninguém prevê totalmente o mercado.”\n\nNos games: hits inesperados surgem enquanto grandes apostas podem falhar.\n\n18. Lei do Sucesso\n\n“O sucesso gera arrogância.”\n\nNos games: sucesso sem feedback leva a lançamentos problemáticos.\n\n19. Lei do Fracasso\n\n“Fracassos devem ser aceitos.”\n\nNos games: muitas IPs se recuperam após erros graves.\n\n20. Lei do Sensacionalismo\n\n“Hype não é sucesso.”\n\nNos games: trailers podem enganar; o produto precisa entregar.\n\n21. Lei da Aceleração\n\n“Tendências duram; modismos morrem.”\n\nNos games: serviço e crossplay são tendências; clones virais são modismos.\n\n22. Lei dos Recursos\n\n“Boas ideias precisam de investimento.”\n\nNos games: infraestrutura, marketing, suporte e comunidade são parte essencial do sucesso.`;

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
              OYASUMI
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
              OYASUMI
            </span>
            <span className="font-mono text-xs tracking-widest uppercase" style={{ color: 'rgba(200,191,168,0.25)' }}>
              OD
            </span>
          </div>

          <p className="font-mono text-xs tracking-widest" style={{ color: 'rgba(200,191,168,0.25)' }}>
            © {new Date().getFullYear()} OYASUMI. Todos os direitos reservados.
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