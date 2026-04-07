import beefChart from '@assets/beefchart_1775020741786.webp';
import steakPrime from '@assets/steak_prime_nobg.png';
import steakTopChoice from '@assets/steak_topchoice_nobg.png';
import steakChoice from '@assets/steak_choice_nobg.png';
import steakSelect from '@assets/steak_select_nobg.png';

const shadow = [
  'drop-shadow(0 0.4vw 0.8vw rgba(0,0,0,0.95))',
  'drop-shadow(0 1vw 2.5vw rgba(0,0,0,0.85))',
  'drop-shadow(0.2vw 0.2vw 0.6vw rgba(0,0,0,0.7))',
  'drop-shadow(-0.15vw -0.1vw 0.4vw rgba(0,0,0,0.5))',
].join(' ');

const grades = [
  {
    img: steakPrime,
    alt: 'PRIME',
    label: 'PRIME',
    bms: 'BMS 9–12',
    color: '#C9A84C',
    bar: '#C9A84C',
    desc: 'Исключительная мраморность. Менее 2% всей говядины — элита мирового рынка.',
  },
  {
    img: steakTopChoice,
    alt: 'TOP CHOICE',
    label: 'TOP CHOICE',
    bms: 'BMS 7–8',
    color: '#D4A85A',
    bar: 'rgba(201,168,76,0.8)',
    desc: 'Высокая мраморность. Насыщенный вкус и сочность, близкие к уровню Prime.',
  },
  {
    img: steakChoice,
    alt: 'CHOICE',
    label: 'CHOICE',
    bms: 'BMS 5–6',
    color: 'rgba(201,168,76,0.72)',
    bar: 'rgba(201,168,76,0.85)',
    desc: 'Хорошая мраморность. Оптимальное соотношение цены и вкусовых качеств.',
  },
  {
    img: steakSelect,
    alt: 'SELECT',
    label: 'SELECT',
    bms: 'BMS 1–4',
    color: '#A09080',
    bar: '#A09080',
    desc: 'Минимальная мраморность. Постное мясо с нежным вкусом, требует маринада.',
  },
];

export default function Slide2CowMap() {
  return (
    <div className="relative w-screen h-screen overflow-hidden flex" style={{ background: '#0A0705' }}>
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at 30% 50%, rgba(201,168,76,0.04) 0%, transparent 60%)' }} />

      {/* Full-width brand strip at top */}
      <div className="absolute top-[3vh] left-0 right-0 flex items-center gap-[2vw] px-[4vw] z-20">
        <div className="h-px flex-1" style={{ background: 'rgba(201,168,76,0.3)' }} />
        <span className="font-body uppercase tracking-[0.35em]" style={{ fontSize: '0.85vw', color: 'rgba(201,168,76,0.75)' }}>МАРМО СТЕЙК</span>
        <div className="h-px flex-1" style={{ background: 'rgba(201,168,76,0.3)' }} />
      </div>

      {/* Left — beef chart with parchment torn-edge mask */}
      <div className="absolute inset-0" style={{
        width: '60%',
        WebkitMaskImage: `url("data:image/svg+xml,${encodeURIComponent('<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'1100\' height=\'620\'><defs><filter id=\'t\' x=\'-6%\' y=\'-6%\' width=\'112%\' height=\'112%\'><feTurbulence type=\'fractalNoise\' baseFrequency=\'0.038 0.03\' numOctaves=\'6\' seed=\'11\' result=\'n\'/><feDisplacementMap in=\'SourceGraphic\' in2=\'n\' scale=\'22\' xChannelSelector=\'R\' yChannelSelector=\'G\'/></filter></defs><rect width=\'1040\' height=\'560\' x=\'30\' y=\'16\' fill=\'white\' filter=\'url(#t)\'/></svg>')}")`,
        maskImage: `url("data:image/svg+xml,${encodeURIComponent('<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'1100\' height=\'620\'><defs><filter id=\'t\' x=\'-6%\' y=\'-6%\' width=\'112%\' height=\'112%\'><feTurbulence type=\'fractalNoise\' baseFrequency=\'0.038 0.03\' numOctaves=\'6\' seed=\'11\' result=\'n\'/><feDisplacementMap in=\'SourceGraphic\' in2=\'n\' scale=\'22\' xChannelSelector=\'R\' yChannelSelector=\'G\'/></filter></defs><rect width=\'1040\' height=\'560\' x=\'30\' y=\'16\' fill=\'white\' filter=\'url(#t)\'/></svg>')}")`,
        maskSize: '100% 100%',
        WebkitMaskSize: '100% 100%',
      }}>
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, transparent 38%, rgba(10,7,5,0.7) 58%, #0A0705 75%)' }} />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(10,7,5,0.6) 0%, transparent 9%, transparent 91%, rgba(10,7,5,0.6) 100%)' }} />

        <img
          src={beefChart}
          crossOrigin="anonymous"
          alt="Карта отрубов говядины"
          className="absolute inset-0 w-full h-full object-contain"
          style={{
            mixBlendMode: 'screen',
            filter: 'brightness(1.08) saturate(1.05) contrast(1.05)',
            padding: '5vh 1vw 3vh 1vw',
          }}
        />
      </div>

      {/* Left overlay — slide title over beef chart */}
      <div className="absolute z-30 px-[4vw]" style={{ top: '3.5vh', left: 0, width: '56%' }}>
        <h2 className="font-display font-bold tracking-tight" style={{ fontSize: '3vw', color: '#F0EAD6', textShadow: '0 2px 12px rgba(0,0,0,0.9), 0 1px 4px rgba(0,0,0,0.8)' }}>
          Анатомия отрубов
        </h2>
      </div>

      {/* Right — marbling grades, vertically centered */}
      <div
        className="absolute right-0 top-0 bottom-0 flex flex-col justify-start px-[2.2vw] pt-[7vh]"
        style={{ width: '40%', transform: 'scale(0.99)', transformOrigin: 'top center' }}
      >
        <div className="h-px w-full mb-[1.5vh]" style={{ background: 'rgba(201,168,76,0.25)' }} />

        <h3 className="font-display font-bold mb-[1.5vh]" style={{ fontSize: '2vw', color: '#C9A84C' }}>
          Мраморность мяса
        </h3>

        <div className="flex flex-col gap-[1.1vh]">
          {grades.map((g, i) => (
            <div key={g.label}>
              <div className="flex items-center gap-[1.2vw]">
                <div className="flex-shrink-0 flex items-center justify-center" style={{ width: '10vw', height: '9.5vh' }}>
                  <img
                    src={g.img}
                    crossOrigin="anonymous"
                    alt={g.alt}
                    className="object-contain w-full h-full"
                    style={{ filter: shadow }}
                  />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-[0.5vw] mb-[0.4vh]">
                    <div className="flex-shrink-0" style={{ width: '0.28vw', height: '2.2vh', borderRadius: '2px', background: g.bar }} />
                    <div>
                      <span className="font-display font-bold" style={{ fontSize: '1.88vw', color: g.color, letterSpacing: '0.07em' }}>{g.label}</span>
                      <span className="font-body ml-[0.5vw]" style={{ fontSize: '1.1vw', color: 'rgba(201,168,76,0.85)' }}>{g.bms}</span>
                    </div>
                  </div>
                  <p className="font-body" style={{ fontSize: '1.15vw', color: 'rgba(240,234,214,0.90)', lineHeight: 1.4 }}>
                    {g.desc}
                  </p>
                </div>
              </div>
              {i < grades.length - 1 && (
                <div className="mt-[1.6vh]" style={{ height: '1px', background: 'rgba(201,168,76,0.1)' }} />
              )}
            </div>
          ))}
        </div>

        <div className="mt-[2.5vh] pt-[2vh]" style={{ borderTop: '1px solid rgba(201,168,76,0.2)' }}>
          <p className="font-body mb-[0.6vh]" style={{ fontSize: '1.15vw', color: 'rgba(201,168,76,0.7)', letterSpacing: '0.04em' }}>
            <span style={{ color: '#C9A84C', fontWeight: 600 }}>BMS</span> — Beef Marbling Score
          </p>
          <p className="font-body" style={{ fontSize: '1.1vw', color: '#A09080', lineHeight: 1.45 }}>
            Японская шкала оценки мраморности от 1 до 12. Чем выше балл — тем больше жировых прожилок внутри мышцы, тем нежнее, сочнее и ароматнее стейк. Всё мясо МАРМО СТЕЙК проходит экспертную оценку перед отправкой.
          </p>
        </div>
      </div>

      {/* Footer */}
      <div className="absolute bottom-0 left-0 right-0 px-[4vw] py-[2.5vh] flex items-center gap-[2vw]">
        <div className="h-px flex-1" style={{ background: 'rgba(201,168,76,0.35)' }} />
        <span className="font-body uppercase tracking-[0.35em]" style={{ fontSize: '0.95vw', color: 'rgba(201,168,76,0.85)' }}>MARMO-STEAK.RU</span>
        <div className="h-px flex-1" style={{ background: 'rgba(201,168,76,0.35)' }} />
      </div>
    </div>
  );
}
