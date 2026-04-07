import { useCallback, useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { slides } from "@/slideLoader";

/*
  ┌─────────────────────────────────────────────────────────────────────┐
  │  СИСТЕМА ВЫЛЕТОВ                                                    │
  │                                                                     │
  │  ████████████████████████████████████████████ ← вылет 2мм (снаружи)│
  │  █ ┌──────────────────────────────────────┐ █                       │
  │  █ │  СЛАЙД 1920×1080 px = зона обреза   │ █                       │
  │  █ │  Весь контент здесь — не ужимается  │ █                       │
  │  █ │  Trim: 210×148 мм                   │ █                       │
  │  █ └──────────────────────────────────────┘ █                       │
  │  ████████████████████████████████████████████                       │
  │                                                                     │
  │  Вылет = тёмная полоса вокруг слайда (добавляется к краям).        │
  │  Фон слайда уходит до края полосы — это и есть цвет вылета.        │
  │  Trim-линия (пунктир) = граница слайда.                             │
  └─────────────────────────────────────────────────────────────────────┘

  SLIDE_W × SLIDE_H = trim-зона (210 × 148 мм)
  BLEED_PX = 19 px ≈ 2 мм при 1920 px = 210 мм
  Bleed box = (1920 + 2×19) × (1080 + 2×19) = 1958 × 1118 px
*/

const SLIDE_W = 1920;
const SLIDE_H = 1080;
/** 2 мм вылет в единицах слайда (1920 px = 210 мм → 1px = 0.109375 мм → 2 мм = 18.3 px) */
const BLEED_PX = 19;

const base = import.meta.env.BASE_URL.replace(/\/$/, "");

function SlideFrame({
  position,
  onLoad,
}: {
  position: number;
  onLoad: () => void;
}) {
  return (
    <iframe
      src={`${base}/slide${position}`}
      title={`slide-${position}`}
      scrolling="no"
      onLoad={onLoad}
      style={{
        width: SLIDE_W,
        height: SLIDE_H,
        border: "none",
        display: "block",
        background: "#0A0705",
        pointerEvents: "none",
      }}
    />
  );
}

export default function PrintPage() {
  const mmRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.107);
  const [loadedCount, setLoadedCount] = useState(0);
  const [downloading, setDownloading] = useState(false);
  const [pdfProgress, setPdfProgress] = useState<{ done: number; total: number } | null>(null);
  const allLoaded = loadedCount >= slides.length;

  /*
   * PDF generation via hidden 1920×1080 iframes + html2canvas + postMessage.
   *
   * Each slide is loaded in a hidden iframe whose viewport is exactly 1920×1080.
   * Inside the iframe, SlidePdfCapture renders the slide, captures it with
   * html2canvas (correct vw/vh), then sends the JPEG via postMessage.
   * jsPDF assembles the images into a PDF.
   */
  async function downloadPdf() {
    setDownloading(true);
    setPdfProgress({ done: 0, total: slides.length });

    const sortedSlides = [...slides].sort((a, b) => a.position - b.position);
    const pngs: string[] = [];

    try {
      for (let i = 0; i < sortedSlides.length; i++) {
        const slide = sortedSlides[i];
        const png = await captureSlide(slide.position);
        pngs.push(png);
        setPdfProgress({ done: i + 1, total: sortedSlides.length });
      }

      // Assemble PDF with jsPDF
      // 210mm × 118.125mm = 16:9 at A5 width
      const { jsPDF } = await import("jspdf");
      const pdf = new jsPDF({ orientation: "landscape", unit: "mm", format: [210, 118.125] });

      for (let i = 0; i < pngs.length; i++) {
        if (i > 0) pdf.addPage([210, 118.125], "landscape");
        pdf.addImage(pngs[i], "JPEG", 0, 0, 210, 118.125);
      }

      pdf.save("marmo-steak-booklet.pdf");
    } catch (err) {
      alert("Ошибка генерации PDF: " + String(err));
    } finally {
      setDownloading(false);
      setPdfProgress(null);
    }
  }

  /*
   * Capture a slide directly in this window — NO iframes.
   *
   * We create a 1920×1080 fixed div, mount the slide component into it with
   * React, then capture with html2canvas. The html2canvas `windowWidth` /
   * `windowHeight` options make vw/vh units resolve to 1920×1080 regardless
   * of the browser window size.  CSS overrides on the wrapper ensure layout
   * classes (w-screen / h-screen) also size to 1920×1080.
   */
  async function captureSlide(position: number): Promise<string> {
    const slide = slides.find((s) => s.position === position);
    if (!slide) throw new Error(`Slide ${position} not found`);

    // Prevent body scrollbars from appearing due to the 1920px wide overlay
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";

    // Full-screen overlay — visible to the browser renderer, hidden to user
    const container = document.createElement("div");
    container.style.cssText = [
      "position:fixed",
      "top:0",
      "left:0",
      "width:1920px",
      "height:1080px",
      "overflow:hidden",
      "z-index:2147483647",
      "background:#0A0705",
      "pointer-events:none",
      "opacity:0.01", // near-invisible but fully rendered by the browser
    ].join(";");
    document.body.appendChild(container);

    const root = createRoot(container);
    try {
      // Override w-screen / h-screen to fill the 1920×1080 parent instead of viewport
      root.render(
        <div style={{ width: 1920, height: 1080, overflow: "hidden" }}
             className="[&_.w-screen]:!w-full [&_.h-screen]:!h-full">
          <slide.Component />
        </div>
      );

      // Wait for React commit + fonts + images
      await document.fonts.ready;
      await new Promise<void>((r) => setTimeout(r, 3000));

      const { default: html2canvas } = await import("html2canvas");
      const raw = await html2canvas(container, {
        scale: 1,
        useCORS: true,
        allowTaint: false,
        backgroundColor: "#0A0705",
        logging: false,
        imageTimeout: 15000,
        /*
         * windowWidth / windowHeight tell html2canvas what to use when
         * resolving vw / vh units in computed styles.  Without this, a
         * 1200px-wide browser window would make `1vw = 12px` instead of
         * `1vw = 19.2px`, distorting anything sized in viewport units.
         */
        windowWidth: 1920,
        windowHeight: 1080,
      });

      // Stamp onto a guaranteed 1920×1080 canvas so jsPDF never stretches
      const out = document.createElement("canvas");
      out.width = 1920;
      out.height = 1080;
      const ctx = out.getContext("2d")!;
      ctx.fillStyle = "#0A0705";
      ctx.fillRect(0, 0, 1920, 1080);
      ctx.drawImage(raw, 0, 0, 1920, 1080);

      return out.toDataURL("image/jpeg", 0.95);
    } finally {
      root.unmount();
      if (container.parentNode) container.parentNode.removeChild(container);
      document.documentElement.style.overflow = prevOverflow;
    }
  }

  /* ── screen scale: fit bleed box (1958px) into 214mm ── */
  useEffect(() => {
    function compute() {
      if (!mmRef.current) return;
      const pxPerMm = mmRef.current.getBoundingClientRect().width;
      // Scale so that (SLIDE_W + 2*BLEED_PX) = 214 mm on screen
      setScale((pxPerMm * 214) / (SLIDE_W + 2 * BLEED_PX));
    }
    compute();
    window.addEventListener("resize", compute);
    return () => window.removeEventListener("resize", compute);
  }, []);

  /* ── beforeprint: set html 1920×1080 so vw/vh are correct inside slides ── */
  useEffect(() => {
    const html = document.documentElement;
    const before = () => {
      html.style.width = "1920px";
      html.style.height = "1080px";
      html.style.overflow = "hidden";
    };
    const after = () => {
      html.style.width = "";
      html.style.height = "";
      html.style.overflow = "";
    };
    window.addEventListener("beforeprint", before);
    window.addEventListener("afterprint", after);
    return () => {
      window.removeEventListener("beforeprint", before);
      window.removeEventListener("afterprint", after);
    };
  }, []);

  const handleFrameLoad = useCallback(() => {
    setLoadedCount((n) => n + 1);
  }, []);

  // Screen dimensions
  const bleedScaled = Math.round(BLEED_PX * scale);
  const slideScaledW = Math.round(SLIDE_W * scale);
  const slideScaledH = Math.round(SLIDE_H * scale);
  const bleedBoxW = slideScaledW + 2 * bleedScaled;
  const bleedBoxH = slideScaledH + 2 * bleedScaled;

  return (
    <>
      {/* ═══════════════════════════════════════════
          SCREEN PREVIEW  (hidden at @media print)
      ═══════════════════════════════════════════ */}
      <div className="print-root no-print-direct">
        <div ref={mmRef} className="measure-1mm" aria-hidden="true" />

        <div
          className="no-print"
          style={{
            textAlign: "center",
            padding: "20px 20px 10px",
            color: "#C9A84C",
            fontFamily: "Inter, sans-serif",
            fontSize: 12,
            letterSpacing: "0.07em",
            textTransform: "uppercase",
          }}
        >
          Предпечатный просмотр — 1920×1080 (trim) + вылет 2 мм снаружи
        </div>

        {slides.map((slide) => (
          <div
            key={slide.id}
            className="print-page-wrap"
            style={{
              width: bleedBoxW,
              height: bleedBoxH,
              background: "#0A0705",
              position: "relative",
            }}
          >
            {/* ── Slide content — positioned inside the bleed strip ── */}
            <div
              style={{
                position: "absolute",
                top: bleedScaled,
                left: bleedScaled,
                width: slideScaledW,
                height: slideScaledH,
                overflow: "hidden",
              }}
            >
              <div
                className="print-slide-inner"
                style={{
                  width: SLIDE_W,
                  height: SLIDE_H,
                  transform: `scale(${scale})`,
                  transformOrigin: "top left",
                }}
              >
                <SlideFrame position={slide.position} onLoad={handleFrameLoad} />
              </div>
            </div>

            {/* ── Trim guide: dashed border at the slide edges ── */}
            <div
              style={{
                position: "absolute",
                top: bleedScaled,
                left: bleedScaled,
                width: slideScaledW,
                height: slideScaledH,
                border: "1px dashed rgba(201,168,76,0.75)",
                boxSizing: "border-box",
                pointerEvents: "none",
                zIndex: 100,
              }}
            />

            {/* ── Corner crop marks (L-shaped) ── */}
            {[
              { top: 0,             left: 0,             borderTop: "1px solid rgba(201,168,76,0.8)", borderLeft: "1px solid rgba(201,168,76,0.8)" },
              { top: 0,             right: 0,            borderTop: "1px solid rgba(201,168,76,0.8)", borderRight: "1px solid rgba(201,168,76,0.8)" },
              { bottom: 0,          left: 0,             borderBottom: "1px solid rgba(201,168,76,0.8)", borderLeft: "1px solid rgba(201,168,76,0.8)" },
              { bottom: 0,          right: 0,            borderBottom: "1px solid rgba(201,168,76,0.8)", borderRight: "1px solid rgba(201,168,76,0.8)" },
            ].map((style, i) => (
              <div
                key={i}
                style={{
                  position: "absolute",
                  width: bleedScaled + 4,
                  height: bleedScaled + 4,
                  pointerEvents: "none",
                  zIndex: 101,
                  ...style,
                }}
              />
            ))}

            {/* ── Bleed zone label (top strip) ── */}
            <div
              style={{
                position: "absolute",
                top: 0,
                left: "50%",
                transform: "translateX(-50%)",
                height: bleedScaled,
                display: "flex",
                alignItems: "center",
                pointerEvents: "none",
                zIndex: 102,
              }}
            >
              <span style={{
                fontFamily: "Inter, sans-serif",
                fontSize: Math.max(7, bleedScaled * 0.5),
                color: "rgba(201,168,76,0.55)",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                whiteSpace: "nowrap",
              }}>
                ВЫЛЕТ 2 ММ
              </span>
            </div>
          </div>
        ))}

        <div className="print-instructions no-print">
          <h3>PDF для типографии</h3>

          {/* Download button — server renders each slide via Puppeteer */}
          <div style={{ marginBottom: 20 }}>
            <button
              onClick={downloadPdf}
              disabled={downloading}
              style={{
                opacity: downloading ? 0.75 : 1,
                cursor: downloading ? "wait" : "pointer",
                background: "linear-gradient(135deg,#C9A84C,#a07c2e)",
                border: "none",
                color: "#0A0705",
                fontWeight: 700,
                fontSize: 15,
                letterSpacing: "0.06em",
                padding: "12px 28px",
                borderRadius: 6,
                width: "100%",
              }}
            >
              {pdfProgress
                ? `⏳ Слайд ${pdfProgress.done}/${pdfProgress.total}… подождите`
                : downloading
                ? "⏳ Генерация PDF…"
                : "⬇ Скачать PDF для типографии"}
            </button>
            <p style={{ color: "#9A8878", fontSize: 12, margin: "8px 0 0" }}>
              Браузер откроет каждый слайд, захватит изображение 1920×1080, соберёт PDF.
              Страниц: {slides.length} шт., формат 210×118 мм (16:9). Занимает ~1–2 мин.
            </p>
          </div>

          <hr style={{ border: "none", borderTop: "1px solid rgba(201,168,76,0.2)", margin: "16px 0" }} />

          <h4 style={{ color: "#B8A898", fontWeight: 600, fontSize: 13, marginBottom: 8 }}>
            Или сохранить вручную через браузер:
          </h4>
          <ul style={{ fontSize: 13 }}>
            <li>
              Слайды:{" "}
              {allLoaded ? (
                <strong style={{ color: "#4caf50" }}>✓ все загружены ({slides.length})</strong>
              ) : (
                <span style={{ color: "#C9A84C" }}>{loadedCount}/{slides.length} загружено…</span>
              )}
            </li>
            <li>Нажмите <strong>Ctrl+P</strong> / <strong>⌘P</strong></li>
            <li>Принтер: <strong>«Сохранить как PDF»</strong></li>
            <li>Размер: <strong>Другой… → 1920 × 1080 пт</strong>, поля: <strong>Нет</strong></li>
            <li>Галочка: <strong>Фоновая графика</strong> — обязательно!</li>
          </ul>
          <button
            onClick={() => window.print()}
            disabled={!allLoaded}
            style={{
              opacity: allLoaded ? 1 : 0.5,
              cursor: allLoaded ? "pointer" : "not-allowed",
              marginTop: 8,
            }}
          >
            {allLoaded ? "🖨 Открыть диалог печати" : `⏳ Ждём загрузки ${loadedCount}/${slides.length}…`}
          </button>

          <p style={{ color: "#9A8878", fontSize: 11, marginTop: 12 }}>
            Зона обреза: 210×118 мм (16:9). Тёмный фон до краёв = вылет 2 мм.
          </p>
        </div>
      </div>

      {/* ═══════════════════════════════════════════
          PRINT-ONLY  — direct React render, no iframes
          @page 1920×1080 → vw=19.2px, vh=10.8px
      ═══════════════════════════════════════════ */}
      <div className="print-direct-root">
        {slides.map((slide) => (
          <div key={slide.id} className="print-direct-slide">
            <slide.Component />
          </div>
        ))}
      </div>
    </>
  );
}
