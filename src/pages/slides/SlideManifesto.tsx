export default function SlideManifesto() {
  return (
    <div className="relative w-screen h-screen overflow-hidden flex" style={{ background: '#0A0705' }}>
      {/* Background gradients */}
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at 30% 60%, rgba(201,168,76,0.06) 0%, transparent 55%), radial-gradient(ellipse at 70% 20%, rgba(120,60,20,0.09) 0%, transparent 50%)' }} />

      {/* Vertical gold line */}
      <div
        className="absolute"
        style={{
          left: '9vw',
          top: '12%',
          bottom: '12%',
          width: 1,
          background: 'linear-gradient(to bottom, transparent, rgba(201,168,76,0.55) 25%, rgba(201,168,76,0.55) 75%, transparent)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-center" style={{ paddingLeft: '13vw', paddingRight: '10vw', paddingTop: '7vh', paddingBottom: '7vh' }}>

        {/* Brand label */}
        <div className="mb-[5vh]">
          <span className="font-body uppercase" style={{ fontSize: '1vw', letterSpacing: '0.42em', color: 'rgba(201,168,76,0.85)' }}>
            МАРМО СТЕЙК — Введение
          </span>
        </div>

        {/* Main quote */}
        <div className="relative mb-[5vh]">
          {/* Decorative opening quote */}
          <div
            className="absolute font-display"
            style={{
              top: '-2.5vh',
              left: '-2.5vw',
              fontSize: '10vw',
              color: 'rgba(201,168,76,0.1)',
              lineHeight: 1,
              pointerEvents: 'none',
              userSelect: 'none',
            }}
          >
            "
          </div>

          <h2
            className="font-display font-semibold relative"
            style={{ fontSize: '5vw', color: '#F0EAD6', lineHeight: 1.25, letterSpacing: '0.01em' }}
          >
            Стейк — это не блюдо.<br />
            Это{' '}
            <span style={{ color: '#C9A84C', fontStyle: 'italic' }}>традиция, точность</span>
            <br />
            и уважение к продукту.
          </h2>
        </div>

        {/* Gold divider */}
        <div className="mb-[4.5vh]" style={{ width: '4vw', height: 1, background: 'rgba(201,168,76,0.45)' }} />

        {/* Two-column body */}
        <div className="grid grid-cols-2" style={{ gap: '4vw', maxWidth: '74vw' }}>
          <p className="font-body" style={{ fontSize: '1.43vw', color: 'rgba(240,234,214,0.90)', lineHeight: 1.8, margin: 0 }}>
            Хороший стейк начинается задолго до гриля. Порода животного, рацион, условия содержания, способ и срок выдержки — каждый этап формирует то, что окажется на вашей тарелке. Случайного результата здесь не бывает.
          </p>
          <p className="font-body" style={{ fontSize: '1.43vw', color: 'rgba(240,234,214,0.90)', lineHeight: 1.8, margin: 0 }}>
            Премиальный стейк — это не про дороговизну. Это про знание: какой отруб выбрать, как его приготовить и что почувствовать. МАРМО СТЕЙК — ваш проводник в культуру, где мясо уважают.
          </p>
        </div>

        {/* Bottom brand accent */}
        <div className="flex items-center mt-[6vh] gap-[2vw]">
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
