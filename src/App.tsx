import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import { slides } from "@/slideLoader";
import PrintPage from "@/pages/PrintPage";

/*
 * SlidePdfCapture — rendered inside a hidden 1920×1080 iframe.
 * Activated by ?pdf=1 URL param on a slide route.
 * After the slide renders and assets load, html2canvas captures the DOM,
 * then sends the PNG to the parent via postMessage.
 */
function SlidePdfCapture({ position }: { position: number }) {
  const slide = slides.find((s) => s.position === position);

  useEffect(() => {
    if (!slide) {
      window.parent.postMessage({ type: "pdf-slide-error", position, error: "Slide not found" }, "*");
      return;
    }

    async function capture() {
      // Wait for fonts, images, and animations to settle
      await document.fonts.ready;
      await new Promise<void>((r) => setTimeout(r, 2500));

      const el = document.getElementById("pdf-slide-root");
      if (!el) return;

      try {
        const { default: html2canvas } = await import("html2canvas");
        const canvas = await html2canvas(el, {
          scale: 1,
          useCORS: true,
          allowTaint: false,
          backgroundColor: "#0A0705",
          logging: false,
          imageTimeout: 15000,
          onclone: (doc) => {
            doc.fonts?.ready;
          },
        });

        /*
         * Normalize the captured canvas to exactly 1920×1080.
         * If the iframe viewport wasn't exactly 1920×1080 (e.g., due to
         * browser/proxy constraints), html2canvas may return a different size.
         * Stretching to 1920×1080 here ensures jsPDF gets the correct aspect
         * ratio and doesn't distort the slide when placing it on the PDF page.
         */
        const normalized = document.createElement("canvas");
        normalized.width = 1920;
        normalized.height = 1080;
        const ctx = normalized.getContext("2d")!;
        ctx.fillStyle = "#0A0705";
        ctx.fillRect(0, 0, 1920, 1080);
        ctx.drawImage(canvas, 0, 0, 1920, 1080);
        const png = normalized.toDataURL("image/jpeg", 0.95);
        window.parent.postMessage({ type: "pdf-slide-capture", position, png }, "*");
      } catch (err) {
        window.parent.postMessage({ type: "pdf-slide-error", position, error: String(err) }, "*");
      }
    }

    capture();
  }, [slide, position]);

  if (!slide) return <div style={{ background: "#0A0705", width: 1920, height: 1080 }} />;

  return (
    <div
      id="pdf-slide-root"
      style={{ width: 1920, height: 1080, overflow: "hidden" }}
    >
      {/* Override w-screen → w-full (1920px) and h-screen → h-full (1080px) */}
      <div className="h-full w-full [&_.h-screen]:!h-full [&_.w-screen]:!w-full">
        <slide.Component />
      </div>
    </div>
  );
}

function getSlideIndex(pathname: string): number {
  const match = pathname.match(/^\/slide(\d+)$/);
  if (!match) return -1;
  const position = parseInt(match[1], 10);
  return slides.findIndex((s) => s.position === position);
}

function SlideEditor() {
  const location = useLocation();
  const navigate = useNavigate();
  const currentIndex = getSlideIndex(location.pathname);

  // In the workspace, the slide iframe is nested inside another iframe,
  // so window.parent !== window.parent.parent. In the deployed SlideViewer,
  // the parent is the top-level window, so they're equal. Disable local
  // navigation only in the workspace — the parent owns it there.
  const navigationDisabledRef = useRef(window.parent !== window.parent.parent);

  useEffect(() => {
    if (currentIndex === -1) return;

    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (navigationDisabledRef.current) return;
      if (event.key === " ") {
        event.preventDefault();
      }
      if ((event.key === "ArrowLeft" || event.key === "ArrowUp") && currentIndex > 0) {
        navigate(`/slide${slides[currentIndex - 1].position}`);
      }
      if (
        (event.key === "ArrowRight" || event.key === "ArrowDown" || event.key === " ") &&
        currentIndex < slides.length - 1
      ) {
        navigate(`/slide${slides[currentIndex + 1].position}`);
      }
    };

    const onClick = (event: MouseEvent) => {
      if (navigationDisabledRef.current) return;
      if (event.button !== 0 || event.metaKey || event.ctrlKey) return;
      const fraction = event.clientX / window.innerWidth;
      if (fraction < 0.4 && currentIndex > 0) {
        navigate(`/slide${slides[currentIndex - 1].position}`);
      } else if (fraction >= 0.4 && currentIndex < slides.length - 1) {
        navigate(`/slide${slides[currentIndex + 1].position}`);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("click", onClick);
    };
  }, [currentIndex, navigate]);

  return (
    <div className="cursor-default select-none">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          style={{ display: index === currentIndex ? "block" : "none" }}
        >
          <slide.Component />
        </div>
      ))}
    </div>
  );
}

function AllSlides() {
  return (
    <div className="bg-black">
      {slides.map((slide) => (
        <div
          key={slide.id}
          className="slide relative aspect-video overflow-hidden"
          style={{ width: "1920px", height: "1080px" }}
        >
          <div className="h-full w-full [&_.h-screen]:!h-full [&_.w-screen]:!w-full">
            <slide.Component />
          </div>
        </div>
      ))}
    </div>
  );
}

// This component is used for the deployed view at `/`
function SlideViewer() {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [dims, setDims] = useState(() => ({
    width: Math.min(window.innerWidth, window.innerHeight * (16 / 9)),
    height: Math.min(window.innerHeight, window.innerWidth * (9 / 16)),
  }));

  useEffect(() => {
    const update = () => {
      setDims({
        width: Math.min(window.innerWidth, window.innerHeight * (16 / 9)),
        height: Math.min(window.innerHeight, window.innerWidth * (9 / 16)),
      });
    };
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight" && event.key !== " ") return;
      if (event.key === " ") event.preventDefault();
      iframeRef.current?.contentWindow?.dispatchEvent(
        new KeyboardEvent("keydown", { key: event.key, code: event.code, bubbles: true }),
      );
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  const firstPosition = slides.length > 0 ? slides[0].position : 1;

  return (
    <div
      className="slide-viewer h-screen w-screen overflow-hidden bg-black flex items-center justify-center"
      onClick={() => iframeRef.current?.focus()}
    >
      <iframe
        ref={iframeRef}
        src={`${base}/slide${firstPosition}`}
        style={{ width: dims.width, height: dims.height, border: "none" }}
        onLoad={() => iframeRef.current?.focus()}
        title="Slide viewer"
      />
    </div>
  );
}

export default function App() {
  const location = useLocation();
  const navigate = useNavigate();

  // DO NOT edit this useEffect - redirects unknown routes to the first slide.
  // The "/" and "/allslides" routes are handled separately below.
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.get("pdf") === "1") return; // pdf capture mode — no redirect
    if (
      location.pathname !== "/" &&
      location.pathname !== "/allslides" &&
      location.pathname !== "/print" &&
      getSlideIndex(location.pathname) === -1
    ) {
      if (slides.length > 0) {
        navigate(`/slide${slides[0].position}`, { replace: true });
      }
    }
  }, [location.pathname, location.search, navigate]);

  // DO NOT edit this useEffect - allows the parent frame to navigate
  // between slides via postMessage so it can avoid changing the iframe
  // src (which causes a white flash).
  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (
        event.data?.type === "navigateToSlide" &&
        typeof event.data.position === "number" &&
        slides.some((s) => s.position === event.data.position)
      ) {
        navigate(`/slide${event.data.position}`);
      }
    };

    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [navigate]);

  // PDF capture mode: ?pdf=1 on any slide route
  const params = new URLSearchParams(location.search);
  if (params.get("pdf") === "1") {
    const index = getSlideIndex(location.pathname);
    const position = index !== -1 ? slides[index].position : -1;
    if (position !== -1) {
      return <SlidePdfCapture position={position} />;
    }
  }

  if (location.pathname === "/") return <SlideViewer />;
  if (location.pathname === "/allslides") return <AllSlides />;
  if (location.pathname === "/print") return <PrintPage />;
  return <SlideEditor />;
}
