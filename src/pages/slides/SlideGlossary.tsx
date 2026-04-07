import steakImg from '@assets/booklet_glossary_steak.png';

const terms = [
  {
    term: "Зерновой откорм",
    en: "Grain-fed",
    tag: "откорм",
    def: "120–200 дней кукурузного или соевого рациона. Формирует обильную мраморность и насыщенный маслянистый вкус. Основа для стейков Prime.",
    color: "rgba(100,180,100,0.75)",
  },
  {
    term: "Травяной откорм",
    en: "Grass-fed",
    tag: "откорм",
    def: "Естественный выпас без зерна. Мясо постнее, с ярким говяжьим вкусом и высоким содержанием омега-3.",
    color: "rgba(100,180,100,0.75)",
  },
  {
    term: "Wagyu",
    en: "Вагю",
    tag: "порода",
    def: "Японская порода с генетической предрасположенностью к мраморности BMS 8–12. Жировые прожилки плавятся уже при 25 °C.",
    color: "#C9A84C",
  },
  {
    term: "Black Angus",
    en: "Блэк Ангус",
    tag: "порода",
    def: "Aberdeen Angus — эталонная американская порода. Стабильная мраморность, стандарт USDA Choice и Prime по всему миру.",
    color: "#C9A84C",
  },
  {
    term: "Signature",
    en: "Мираторг",
    tag: "линейка",
    def: "Говядина особой категории — высший уровень мраморности Prime. Размер зоны рибай от 65 до 100 см², мраморность свыше 900 очков по системе USDA.",
    color: "rgba(180,130,220,0.85)",
  },
  {
    term: "Matured Beef",
    en: "Мираторг",
    tag: "линейка",
    def: "Мясо Black Angus травяного откорма. Длительный выпас формирует натуральный вкус с лёгкой кислинкой и характерную зернистую структуру, приятную в жевании.",
    color: "rgba(180,130,220,0.85)",
  },
  {
    term: "Vaca Vieja",
    en: "Мираторг",
    tag: "линейка",
    def: "Бренд «Мираторга» — дословно «старая корова». Коровы старше 12 лет, выдержка от 60 дней в камерах сухого вызревания при +2 °C и стабильной влажности.",
    color: "rgba(180,130,220,0.85)",
  },
];

export default function SlideGlossary() {
  return (
    <div className="relative w-screen h-screen overflow-hidden" style={{ background: '#0A0705' }}>

      {/* Right — photo panel (same structure as Slide4) */}
      <div className="absolute right-0 top-0 w-[38%] h-full">
        <img
          src={steakImg}
          crossOrigin="anonymous"
          alt="Премиальный стейк"
          className="w-full h-full object-cover"
          style={{ opacity: 0.75 }}
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, #0A0705 0%, transparent 55%)' }} />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(10,7,5,0.5) 0%, transparent 25%, rgba(10,7,5,0.5) 100%)' }} />
      </div>

      {/* Subtle ambient glow */}
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at 25% 50%, rgba(139,26,26,0.05) 0%, transparent 55%)' }} />

      {/* Left — content (65% width, same as Slide4) */}
      <div className="relative z-10 flex flex-col h-full px-[6vw] pt-[4vh] pb-[3.5vh]" style={{ width: '65%' }}>

        {/* Header */}
        <div className="flex items-center gap-[1.5vw] mb-[2vh]">
          <div className="h-px flex-1" style={{ background: 'rgba(201,168,76,0.3)' }} />
          <span className="font-body uppercase tracking-[0.3em]" style={{ fontSize: '0.85vw', color: '#C9A84C' }}>Терминология</span>
        </div>

        <h2 className="font-display font-bold tracking-tight mb-[0.4vh]" style={{ fontSize: '3.5vw', color: '#F0EAD6', lineHeight: 1.1 }}>
          Язык стейк-хауса
        </h2>
        <p className="font-body mb-[1.5vh]" style={{ fontSize: '1.3vw', color: 'rgba(201,168,76,0.85)' }}>
          7 терминов, которые делают из любителя знатока
        </p>

        {/* Terms — single column vertical list */}
        <div className="flex flex-col flex-1 justify-between">
          {terms.map((t, i) => (
            <div
              key={t.term}
              className="flex items-start gap-[1.2vw]"
              style={{
                paddingBottom: i < terms.length - 1 ? '0.85vh' : 0,
                borderBottom: i < terms.length - 1 ? '1px solid rgba(201,168,76,0.09)' : 'none',
              }}
            >
              {/* Left accent line */}
              <div className="flex-shrink-0 mt-[0.4vh]" style={{ width: '0.25vw', height: '2.8vh', background: t.color, borderRadius: 2 }} />

              {/* Term + definition */}
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline gap-[0.7vw] mb-[0.15vh] flex-wrap">
                  <span className="font-display font-bold" style={{ fontSize: '1.5vw', color: t.color, letterSpacing: '0.02em' }}>
                    {t.term}
                  </span>
                  <span className="font-body uppercase ml-auto" style={{
                    fontSize: '0.78vw', letterSpacing: '0.14em',
                    color: t.color, border: `1px solid ${t.color}`,
                    borderRadius: 2, padding: '1px 4px', opacity: 0.7,
                  }}>
                    {t.tag}
                  </span>
                </div>
                <p className="font-body" style={{ fontSize: '1.08vw', color: 'rgba(240,234,214,0.90)', lineHeight: 1.38, margin: 0 }}>
                  {t.def}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom brand */}
        <div className="flex items-center mt-[2vh] gap-[2vw]">
          <div className="h-px flex-1" style={{ background: 'rgba(201,168,76,0.4)' }} />
          <span className="font-body uppercase" style={{ fontSize: '0.95vw', color: 'rgba(201,168,76,0.85)', letterSpacing: '0.35em' }}>
            marmo-steak.ru
          </span>
          <div className="h-px flex-1" style={{ background: 'rgba(201,168,76,0.4)' }} />
        </div>
      </div>
    </div>
  );
}
