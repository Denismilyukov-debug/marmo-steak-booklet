import logoSrc from '@assets/marmo_logo_nobg.png';
import qrWebSrc from '@assets/image_1775034122090.png';
import qrTgSrc from '@assets/telegram_channel_qr.png';

export default function SlideContacts() {
  const shadow = 'drop-shadow(0 0.4vw 1.2vw rgba(0,0,0,0.85))';

  const qrSize = '5.7vw';

  return (
    <div
      className="relative w-screen h-screen overflow-hidden flex flex-col items-center justify-center"
      style={{ background: '#0A0705' }}
    >
      {/* Top accent line */}
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(201,168,76,0.3), transparent)' }} />

      {/* Center block */}
      <div className="relative z-10 flex flex-col items-center text-center px-[8vw]">

        {/* Logo */}
        <img
          src={logoSrc}
          crossOrigin="anonymous"
          alt="МАРМО СТЕЙК"
          className="object-contain mb-[2.5vh]"
          style={{ width: '14.3vw', height: '14.3vw', filter: shadow }}
        />

        {/* Brand name */}
        <p
          className="font-body uppercase tracking-[0.45em] mb-[1.5vh]"
          style={{ fontSize: '1.1vw', color: '#C9A84C' }}
        >
          МАРМО СТЕЙК
        </p>

        {/* Divider */}
        <div className="flex items-center gap-[2vw] w-full max-w-[28vw] mb-[3.5vh]">
          <div className="h-px flex-1" style={{ background: 'rgba(201,168,76,0.3)' }} />
          <div className="w-[0.35vw] h-[0.35vw] rounded-full" style={{ background: 'rgba(201,168,76,0.5)' }} />
          <div className="h-px flex-1" style={{ background: 'rgba(201,168,76,0.3)' }} />
        </div>

        {/* Tagline */}
        <p
          className="font-display font-bold tracking-tight"
          style={{ fontSize: '2.8vw', color: '#F0EAD6', lineHeight: 1.15 }}
        >
          Ресторанное качество —<br />к вашему столу
        </p>
      </div>

      {/* Contacts — pinned to bottom with inline QR codes */}
      <div
        className="absolute bottom-0 left-0 right-0 px-[7vw] py-[4.2vh] flex items-center justify-center gap-[6vw]"
        style={{ borderTop: '1px solid rgba(201,168,76,0.15)' }}
      >
        {/* Site */}
        <div className="flex items-center gap-[1.8vw]">
          <div className="p-[0.42vw] rounded-sm flex-shrink-0" style={{ background: 'rgba(255,255,255,0.93)' }}>
            <img src={qrWebSrc} crossOrigin="anonymous" alt="QR сайт" style={{ width: qrSize, height: qrSize, display: 'block' }} />
          </div>
          <div>
            <p className="font-body uppercase tracking-[0.22em] mb-[0.5vh]" style={{ fontSize: '1.02vw', color: 'rgba(201,168,76,0.85)' }}>Сайт</p>
            <p className="font-body uppercase tracking-[0.12em]" style={{ fontSize: '1.44vw', color: 'rgba(201,168,76,0.85)' }}>marmo-steak.ru</p>
          </div>
        </div>

        <div style={{ width: '1px', height: '6.7vh', background: 'rgba(201,168,76,0.18)', flexShrink: 0 }} />

        {/* Phone — no QR */}
        <div className="text-center">
          <p className="font-body uppercase tracking-[0.22em] mb-[0.5vh]" style={{ fontSize: '1.02vw', color: 'rgba(201,168,76,0.85)' }}>Телефон</p>
          <p className="font-body" style={{ fontSize: '1.44vw', color: 'rgba(240,234,214,0.65)' }}>8 912 888 35 55</p>
        </div>

        <div style={{ width: '1px', height: '6.7vh', background: 'rgba(201,168,76,0.18)', flexShrink: 0 }} />

        {/* Telegram */}
        <div className="flex items-center gap-[1.8vw]">
          <div className="p-[0.42vw] rounded-sm flex-shrink-0" style={{ background: 'rgba(255,255,255,0.93)' }}>
            <img src={qrTgSrc} crossOrigin="anonymous" alt="QR Telegram" style={{ width: qrSize, height: qrSize, display: 'block' }} />
          </div>
          <div>
            <p className="font-body uppercase tracking-[0.22em] mb-[0.5vh]" style={{ fontSize: '1.02vw', color: 'rgba(201,168,76,0.85)' }}>Telegram</p>
            <p className="font-body" style={{ fontSize: '1.44vw', color: 'rgba(240,234,214,0.65)' }}>@marmo_steak</p>
          </div>
        </div>
      </div>

      {/* Bottom accent line */}
      <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(201,168,76,0.3), transparent)' }} />
    </div>
  );
}
