import donenessImg from '@assets/image_1775032071211.png';

export default function SlideDoneness() {
  return (
    <div className="relative w-screen h-screen overflow-hidden flex flex-col" style={{ background: '#000000' }}>

      {/* Top brand header + slide title */}
      <div className="relative z-20 px-[7vw] pt-[3vh] pb-[1.5vh]">
        <div className="flex items-center gap-[2vw] mb-[1.5vh]">
          <div className="h-px flex-1" style={{ background: 'rgba(201,168,76,0.3)' }} />
          <span className="font-body uppercase tracking-[0.3em]" style={{ fontSize: '1vw', color: '#C9A84C' }}>МАРМО СТЕЙК</span>
          <div className="h-px flex-1" style={{ background: 'rgba(201,168,76,0.3)' }} />
        </div>
        <h2 className="font-display font-bold tracking-tight" style={{ fontSize: '3vw', color: '#F0EAD6' }}>
          Степени прожарки
        </h2>
      </div>

      {/* Image */}
      <div className="relative flex-1 overflow-hidden" style={{ background: '#000000' }}>
        <img
          src={donenessImg}
          crossOrigin="anonymous"
          alt="Степени прожарки стейка"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            objectPosition: 'center center',
            display: 'block',
          }}
        />
      </div>

      {/* Bottom brand footer */}
      <div className="relative z-20 flex items-center gap-[2vw] px-[7vw] pb-[3vh] pt-[2vh]">
        <div className="h-px flex-1" style={{ background: 'rgba(201,168,76,0.4)' }} />
        <span className="font-body uppercase tracking-[0.35em]" style={{ fontSize: '0.95vw', color: 'rgba(201,168,76,0.85)' }}>
          marmo-steak.ru
        </span>
        <div className="h-px flex-1" style={{ background: 'rgba(201,168,76,0.4)' }} />
      </div>

    </div>
  );
}
