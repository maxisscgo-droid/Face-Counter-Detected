"use client";

import { useEffect, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import FadeIn from "./FadeIn";

/**
 * Recorrido narrado (presentador en video) incrustado.
 * Los archivos viven en public/recorrido/ (copia de ag-sie/recorrido/).
 * La página interna avisa su altura con postMessage para que el marco no tenga scroll propio.
 */
export default function ComoFunciona() {
  const [alto, setAlto] = useState(640);

  useEffect(() => {
    const onMsg = (e: MessageEvent) => {
      if (e.origin !== window.location.origin) return;
      const h = (e.data as { agsieAltura?: unknown } | null)?.agsieAltura;
      if (typeof h !== "number" || !(h > 200 && h < 3000)) return;
      setAlto((prev) => (Math.abs(prev - h) > 2 ? Math.ceil(h) : prev));
    };
    window.addEventListener("message", onMsg);
    return () => window.removeEventListener("message", onMsg);
  }, []);

  useEffect(() => {
    ScrollTrigger.refresh();
  }, [alto]);

  return (
    <section id="como-funciona" className="band">
      <div className="wrap">
        <FadeIn><h2 className="max-w-[22ch]">Mira cómo te ayuda AG-SIE, en 2 minutos.</h2></FadeIn>
        <FadeIn><p className="lede mt-6">Un ganadero te lo explica escena por escena: la llegada del ganado, los comederos, la planta, la salud y lo que te cuesta cada kilo.</p></FadeIn>
        <FadeIn className="mt-10">
          <iframe
            id="recorrido"
            src="/recorrido/index.html#embed"
            title="Recorrido narrado de AG-SIE"
            loading="lazy"
            allow="autoplay; fullscreen"
            style={{ width: "100%", maxWidth: 960, height: alto, border: 0, display: "block", background: "transparent", scrollMarginTop: 84 }}
          />
        </FadeIn>
      </div>
    </section>
  );
}
