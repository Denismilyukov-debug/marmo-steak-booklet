import platedImg from '@assets/booklet_slide4_plated.png';

export default function Slide4Culture() {
  return (
    <div className="relative w-screen h-screen overflow-hidden" style={{ background: '#0A0705' }}>
      <div className="absolute right-0 top-0 w-[38%] h-full">
        <img
          src={platedImg}
          crossOrigin="anonymous"
          alt="Идеально приготовленный стейк"
          className="w-full h-full object-cover"
          style={{ opacity: 0.6 }}
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, #0A0705 0%, transparent 50%)' }} />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(10,7,5,0.5) 0%, transparent 30%, rgba(10,7,5,0.5) 100%)' }} />
      </div>
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at 30% 50%, rgba(139,26,26,0.06) 0%, transparent 60%)' }} />

      <div className="relative z-10 flex flex-col h-full px-[7vw] pt-[5vh] pb-[4vh]" style={{ width: '65%' }}>
        <div className="flex items-center gap-[2vw] mb-[1.5vh]">
          <div className="h-px flex-1" style={{ background: 'rgba(201,168,76,0.3)' }} />
          <span className="font-body uppercase tracking-[0.3em]" style={{ fontSize: '1.1vw', color: '#C9A84C' }}>МАРМО СТЕЙК</span>
          <div className="h-px flex-1" style={{ background: 'rgba(201,168,76,0.3)' }} />
        </div>

        <h2 className="font-display font-bold tracking-tight mb-[0.5vh]" style={{ fontSize: '3vw', color: '#F0EAD6' }}>
          Культура мяса
        </h2>
        <p className="font-body mb-[3vh]" style={{ fontSize: '1.5vw', color: '#B8A898' }}>
          Что важно знать о выдержке и хранении
        </p>

        <div className="grid grid-cols-2 gap-[1.6vw]">
          <div className="rounded" style={{ padding: '1.5vh 1.5vw', background: 'rgba(201,168,76,0.06)', border: '1px solid rgba(201,168,76,0.2)' }}>
            <div className="flex items-center gap-[0.8vw] mb-[0.8vh]">
              <div className="rounded-full flex-shrink-0" style={{ width: '0.6vw', height: '0.6vw', background: '#C9A84C' }} />
              <p className="font-display font-bold" style={{ fontSize: '1.8vw', color: '#C9A84C' }}>Охлаждённое</p>
            </div>
            <p className="font-body" style={{ fontSize: '1.18vw', color: 'rgba(240,234,214,0.75)', lineHeight: 1.55 }}>
              Хранится при 0 до +4 °C. Все соки и структура волокон сохранены. Мясо сразу готово к приготовлению. Максимальный вкус.
            </p>
          </div>

          <div className="rounded" style={{ padding: '1.5vh 1.5vw', background: 'rgba(122,107,90,0.06)', border: '1px solid rgba(122,107,90,0.2)' }}>
            <div className="flex items-center gap-[0.8vw] mb-[0.8vh]">
              <div className="rounded-full flex-shrink-0" style={{ width: '0.6vw', height: '0.6vw', background: '#7A6B5A' }} />
              <p className="font-display font-bold" style={{ fontSize: '1.8vw', color: '#A09080' }}>Замороженное</p>
            </div>
            <p className="font-body" style={{ fontSize: '1.18vw', color: 'rgba(240,234,214,0.90)', lineHeight: 1.55 }}>
              Хранится при -18 °C. Удобно для длительного хранения. Размораживайте медленно в холодильнике — 12-24 часа.
            </p>
          </div>

          <div className="rounded" style={{ padding: '1.5vh 1.5vw', background: 'rgba(201,168,76,0.06)', border: '1px solid rgba(201,168,76,0.2)' }}>
            <div className="flex items-center gap-[0.8vw] mb-[0.8vh]">
              <div className="rounded-full flex-shrink-0" style={{ width: '0.6vw', height: '0.6vw', background: '#C9A84C' }} />
              <p className="font-display font-bold" style={{ fontSize: '1.8vw', color: '#C9A84C' }}>Сухая выдержка</p>
            </div>
            <p className="font-body" style={{ fontSize: '1.18vw', color: 'rgba(240,234,214,0.75)', lineHeight: 1.55 }}>
              Dry Aged — от 21 до 120 дней при особом микроклимате. Ферменты размягчают волокна. Концентрированный ореховый вкус.
            </p>
          </div>

          <div className="rounded" style={{ padding: '1.5vh 1.5vw', background: 'rgba(122,107,90,0.06)', border: '1px solid rgba(122,107,90,0.2)' }}>
            <div className="flex items-center gap-[0.8vw] mb-[0.8vh]">
              <div className="rounded-full flex-shrink-0" style={{ width: '0.6vw', height: '0.6vw', background: '#7A6B5A' }} />
              <p className="font-display font-bold" style={{ fontSize: '1.8vw', color: '#A09080' }}>Влажная выдержка</p>
            </div>
            <p className="font-body" style={{ fontSize: '1.18vw', color: 'rgba(240,234,214,0.90)', lineHeight: 1.55 }}>
              Wet Aged — мясо зреет в вакуумной упаковке. Мягкость без потери веса. Мягкий вкус с едва уловимой кислинкой.
            </p>
          </div>
        </div>

        <div className="flex-1" />

        {/* Preparation tips — plain text, two columns */}
        <div className="grid grid-cols-2 gap-[2vw]">
          <div className="flex gap-[0.7vw] items-start">
            <div className="rounded-full flex-shrink-0 mt-[0.55vh]" style={{ width: '0.4vw', height: '0.4vw', background: 'rgba(201,168,76,0.4)' }} />
            <p className="font-body" style={{ fontSize: '1.1vw', color: 'rgba(240,234,214,0.85)', lineHeight: 1.6 }}>
              <span style={{ color: '#F0EAD6', fontWeight: 600 }}>Перед жаркой</span> — достаньте мясо за 60–180 минут, дайте согреться до комнатной температуры и насытиться кислородом.
            </p>
          </div>
          <div className="flex gap-[0.7vw] items-start">
            <div className="rounded-full flex-shrink-0 mt-[0.55vh]" style={{ width: '0.4vw', height: '0.4vw', background: 'rgba(201,168,76,0.6)' }} />
            <p className="font-body" style={{ fontSize: '1.1vw', color: 'rgba(240,234,214,0.85)', lineHeight: 1.6 }}>
              <span style={{ color: '#F0EAD6', fontWeight: 600 }}>После жарки</span> — дайте стейку отдохнуть 3–5 минут под фольгой с зазорами для пара. Соки перераспределятся, мясо останется сочным.
            </p>
          </div>
        </div>

        <div className="flex-1" />

        {/* Footer — stays within the text column, not under the image */}
        <div className="flex items-center gap-[2vw]">
          <div className="h-px flex-1" style={{ background: 'rgba(201,168,76,0.35)' }} />
          <span className="font-body uppercase tracking-[0.35em]" style={{ fontSize: '1.05vw', color: 'rgba(201,168,76,0.85)' }}>MARMO-STEAK.RU</span>
          <div className="h-px flex-1" style={{ background: 'rgba(201,168,76,0.35)' }} />
        </div>
      </div>
    </div>
  );
}
