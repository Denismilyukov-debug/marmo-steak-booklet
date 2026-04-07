import marblingImg from '@assets/booklet_slide3_marbling.png';

export default function Slide3Grading() {
  return (
    <div className="relative w-screen h-screen overflow-hidden flex" style={{ background: '#0A0705' }}>
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at 20% 50%, rgba(139,26,26,0.08) 0%, transparent 60%)' }} />

      <div className="w-[42%] relative flex-shrink-0">
        <img
          src={marblingImg}
          crossOrigin="anonymous"
          alt="Мраморность мяса"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, transparent 60%, #0A0705 100%)' }} />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(10,7,5,0.4) 0%, transparent 30%, rgba(10,7,5,0.4) 100%)' }} />
        <div className="absolute bottom-[4vh] left-[3vw] right-[2vw]">
          <p className="font-display italic" style={{ fontSize: '1.8vw', color: 'rgba(240,234,214,0.85)' }}>
            "Мраморность — это прожилки жира внутри мышцы, которые тают при нагреве и создают неповторимый вкус"
          </p>
        </div>
      </div>

      <div className="flex-1 flex flex-col justify-center px-[4vw] py-[5vh]">
        <div className="flex items-center gap-[1.5vw] mb-[2vh]">
          <div className="h-px flex-1" style={{ background: 'rgba(201,168,76,0.3)' }} />
          <span className="font-body uppercase tracking-[0.3em]" style={{ fontSize: '0.9vw', color: '#C9A84C' }}>Классификация</span>
        </div>

        <h2 className="font-display font-bold tracking-tight mb-[0.5vh]" style={{ fontSize: '4vw', color: '#F0EAD6' }}>
          Градация
        </h2>
        <h2 className="font-display font-bold tracking-tight mb-[3vh]" style={{ fontSize: '4vw', color: '#C9A84C' }}>
          качества мяса
        </h2>

        <div className="flex flex-col gap-[2vh]">
          <div className="rounded overflow-hidden" style={{ border: '1px solid rgba(201,168,76,0.35)' }}>
            <div className="flex items-center gap-[1.5vw] px-[1.5vw] py-[1.5vh]" style={{ background: 'rgba(201,168,76,0.12)' }}>
              <div className="flex-shrink-0 rounded" style={{ width: '0.5vw', height: '5vh', background: '#C9A84C' }} />
              <div>
                <p className="font-display font-bold" style={{ fontSize: '2.2vw', color: '#C9A84C' }}>PRIME</p>
                <p className="font-body" style={{ fontSize: '1.1vw', color: '#B8A898' }}>Высшая категория США / Мраморность BMS 9-12</p>
              </div>
            </div>
            <div className="px-[1.5vw] py-[1.2vh]" style={{ background: 'rgba(201,168,76,0.04)' }}>
              <p className="font-body" style={{ fontSize: '1.2vw', color: 'rgba(240,234,214,0.90)', lineHeight: 1.6 }}>
                Обильная мраморность. Менее 2% всей говядины достигает этого уровня. Идеальный баланс нежности, сочности и вкуса.
              </p>
            </div>
          </div>

          <div className="rounded overflow-hidden" style={{ border: '1px solid rgba(201,168,76,0.2)' }}>
            <div className="flex items-center gap-[1.5vw] px-[1.5vw] py-[1.5vh]" style={{ background: 'rgba(201,168,76,0.07)' }}>
              <div className="flex-shrink-0 rounded" style={{ width: '0.5vw', height: '5vh', background: 'rgba(201,168,76,0.7)' }} />
              <div>
                <p className="font-display font-bold" style={{ fontSize: '2.2vw', color: 'rgba(201,168,76,0.85)' }}>CHOICE</p>
                <p className="font-body" style={{ fontSize: '1.1vw', color: '#B8A898' }}>Выбор / BMS 5-8</p>
              </div>
            </div>
            <div className="px-[1.5vw] py-[1.2vh]" style={{ background: 'rgba(201,168,76,0.03)' }}>
              <p className="font-body" style={{ fontSize: '1.2vw', color: 'rgba(240,234,214,0.90)', lineHeight: 1.6 }}>
                Хорошая мраморность. Мягкий, сочный и вкусный стейк при правильном приготовлении. Оптимальное соотношение цены и качества.
              </p>
            </div>
          </div>

          <div className="rounded overflow-hidden" style={{ border: '1px solid rgba(122,107,90,0.25)' }}>
            <div className="flex items-center gap-[1.5vw] px-[1.5vw] py-[1.5vh]" style={{ background: 'rgba(122,107,90,0.08)' }}>
              <div className="flex-shrink-0 rounded" style={{ width: '0.5vw', height: '5vh', background: '#7A6B5A' }} />
              <div>
                <p className="font-display font-bold" style={{ fontSize: '2.2vw', color: '#9A9A9A' }}>SELECT</p>
                <p className="font-body" style={{ fontSize: '1.1vw', color: '#9A8878' }}>Стандарт / BMS 1-4</p>
              </div>
            </div>
            <div className="px-[1.5vw] py-[1.2vh]">
              <p className="font-body" style={{ fontSize: '1.2vw', color: 'rgba(240,234,214,0.90)', lineHeight: 1.6 }}>
                Минимальная мраморность. Более постное мясо. Требует маринования или медленного приготовления для раскрытия вкуса.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-[2.5vh] pt-[2vh]" style={{ borderTop: '1px solid rgba(201,168,76,0.15)' }}>
          <p className="font-body" style={{ fontSize: '1.1vw', color: '#B8A898', lineHeight: 1.7 }}>
            В России аналогом служит система BMS (Beef Marbling Score) от 1 до 12. Всё мясо МАРМО СТЕЙК проходит экспертную оценку перед отправкой.
          </p>
        </div>
      </div>
    </div>
  );
}
