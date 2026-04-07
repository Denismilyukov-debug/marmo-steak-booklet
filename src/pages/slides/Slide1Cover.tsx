import logoSrc from '@assets/marmo_logo_nobg.png';
import heroSrc from '@assets/booklet_slide1_hero.png';

export default function Slide1Cover() {
  return (
    <div className="relative w-screen h-screen overflow-hidden" style={{ background: '#0A0705' }}>
      <img
        src={heroSrc}
        crossOrigin="anonymous"
        alt="Premium steak"
        className="absolute inset-0 w-full h-full object-cover"
        style={{ opacity: 0.55 }}
      />
      <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(10,7,5,0.75) 0%, rgba(10,7,5,0.35) 40%, rgba(10,7,5,0.80) 100%)' }} />
      <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(10,7,5,0.6) 0%, transparent 60%)' }} />

      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-[8vw]">
        <img
          src={logoSrc}
          crossOrigin="anonymous"
          alt="МАРМО СТЕЙК"
          className="object-contain mb-[2.5vh]"
          style={{
            width: '14vw',
            height: '14vw',
            filter: [
              'drop-shadow(0 0 1.5vw rgba(201,168,76,0.18))',
              'drop-shadow(0 0 0.5vw rgba(201,168,76,0.25))',
              'drop-shadow(0 0.5vw 1.5vw rgba(0,0,0,0.9))',
              'drop-shadow(0 1vw 3vw rgba(0,0,0,0.7))',
            ].join(' '),
          }}
        />

        <div className="flex items-center gap-[2vw] mb-[3vh]">
          <div className="h-px" style={{ width: '7vw', background: '#C9A84C' }} />
          <span className="font-body uppercase tracking-[0.35em]" style={{ fontSize: '1.1vw', color: '#C9A84C' }}>
            Премиальное мясо России
          </span>
          <div className="h-px" style={{ width: '7vw', background: '#C9A84C' }} />
        </div>

        <h1 className="font-display font-bold tracking-tight leading-none" style={{ fontSize: '8vw', color: '#F0EAD6' }}>
          ИСКУССТВО
        </h1>
        <h1 className="font-display font-bold tracking-tight leading-none mb-[2.5vh]" style={{ fontSize: '8vw', color: '#C9A84C' }}>
          МЯСА
        </h1>

        <p className="font-body tracking-[0.25em] uppercase mb-[5vh]" style={{ fontSize: '1.6vw', color: 'rgba(201,168,76,0.90)' }}>
          Путеводитель по мясной культуре
        </p>

        <div className="flex items-center gap-[2vw]" style={{ width: '40vw' }}>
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
