import marblingImg from '@assets/booklet_slide3_marbling.png';

const steps = [
  {
    num: "01",
    icon: "🐄",
    label: "Порода",
    desc: "Абердин-ангус, Херефорд, Вагю. Генетика определяет предрасположенность к мраморности ещё до рождения.",
  },
  {
    num: "02",
    icon: "🌾",
    label: "Откорм",
    desc: "120–200 дней зернового рациона для формирования обильной мраморности и характерного вкуса.",
  },
  {
    num: "03",
    icon: "❄️",
    label: "Выдержка",
    desc: "Сухая выдержка от 21 дня при 1–3 °C. Ферменты работают — вкус становится глубже и насыщеннее.",
  },
  {
    num: "04",
    icon: "🔪",
    label: "Нарезка",
    desc: "Рибай, тендерлойн, стриплойн — строго поперёк волокна. Каждый отруб имеет свой характер.",
  },
  {
    num: "05",
    icon: "🔥",
    label: "Гриль",
    desc: "270–300 °C, корочка Майяра за 2–3 мин с каждой стороны. Отдых 4–5 мин под фольгой обязателен.",
  },
  {
    num: "06",
    icon: "🍽️",
    label: "Тарелка",
    desc: "Fleur de sel, каплю масла, веточку тимьяна. Больше ничего — продукт говорит сам за себя.",
  },
];

export default function Slide2Journey() {
  return (
    <div className="relative w-screen h-screen overflow-hidden flex" style={{ background: '#0A0705' }}>
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at 75% 50%, rgba(201,168,76,0.04) 0%, transparent 55%)' }} />

      {/* Left — marbled meat photo */}
      <div className="w-[42%] relative flex-shrink-0">
        <img
          src={marblingImg}
          crossOrigin="anonymous"
          alt="Мраморное мясо"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, transparent 55%, #0A0705 100%)' }} />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(10,7,5,0.45) 0%, transparent 25%, transparent 75%, rgba(10,7,5,0.55) 100%)' }} />

        {/* Quote overlay */}
        <div className="absolute bottom-[4vh] left-[3vw] right-[2vw]">
          <p className="font-display italic" style={{ fontSize: '2.62vw', color: 'rgba(240,234,214,0.95)', lineHeight: 1.45, textShadow: '0 2px 8px rgba(0,0,0,0.95), 0 1px 3px rgba(0,0,0,1), 0 4px 20px rgba(0,0,0,0.9)' }}>
            "Каждый стейк — это история от поля до тарелки"
          </p>
          <div className="mt-[1.2vh]" style={{ width: '3vw', height: 1, background: 'rgba(201,168,76,0.5)' }} />
        </div>
      </div>

      {/* Right — 6 steps */}
      <div className="flex-1 flex flex-col justify-center px-[3.5vw] py-[4vh]">

        {/* Header */}
        <div className="flex items-center gap-[1.5vw] mb-[2.5vh]">
          <div className="h-px flex-1" style={{ background: 'rgba(201,168,76,0.3)' }} />
          <span className="font-body uppercase tracking-[0.3em]" style={{ fontSize: '0.85vw', color: '#C9A84C' }}>Производство</span>
        </div>

        <h2 className="font-display font-bold tracking-tight mb-[0.4vh]" style={{ fontSize: '3vw', color: '#F0EAD6', lineHeight: 1.1 }}>
          Путь к тарелке
        </h2>
        <p className="font-body mb-[2.5vh]" style={{ fontSize: '1.32vw', color: 'rgba(201,168,76,0.85)' }}>
          6 этапов, скрытых за каждым куском
        </p>

        {/* Steps grid — 2 columns */}
        <div className="grid grid-cols-2 gap-x-[2vw] gap-y-[1.6vh] flex-1">
          {steps.map((s, i) => (
            <div
              key={s.num}
              className="flex gap-[0.8vw] items-start"
              style={{
                paddingBottom: '1.4vh',
                borderBottom: i < 4 ? '1px solid rgba(201,168,76,0.08)' : 'none',
              }}
            >
              {/* Step number */}
              <div className="flex-shrink-0 flex flex-col items-center" style={{ paddingTop: '0.2vh' }}>
                <span
                  className="font-display"
                  style={{ fontSize: '1.92vw', fontWeight: 300, color: 'rgba(201,168,76,0.25)', lineHeight: 1 }}
                >
                  {s.num}
                </span>
              </div>

              {/* Content */}
              <div>
                <div className="flex items-center gap-[0.5vw] mb-[0.5vh]">
                  <span style={{ fontSize: '1.26vw' }}>{s.icon}</span>
                  <span
                    className="font-body uppercase tracking-[0.08em]"
                    style={{ fontSize: '1.02vw', fontWeight: 700, color: '#C9A84C' }}
                  >
                    {s.label}
                  </span>
                </div>
                <p
                  className="font-body"
                  style={{ fontSize: '1.32vw', color: 'rgba(240,234,214,0.90)', lineHeight: 1.6, margin: 0 }}
                >
                  {s.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom brand line */}
        <div className="mt-[2vh] flex items-center gap-[2vw]">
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
