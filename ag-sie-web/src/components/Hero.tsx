"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useUi } from "./UiProvider";
import { CONFIG, waLink } from "@/lib/config";

/**
 * MECANISMO PROTAGONISTA
 * La tablet queda fija (pin de ScrollTrigger) durante ~2 alturas de pantalla.
 * Con el scroll gira despacio sobre su eje Y y se reduce de escala, mientras
 * el texto de fondo cambia en tres etapas. Después se libera.
 */
export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const { reduced, openModal } = useUi();
  const [stage, setStage] = useState(0);

  useEffect(() => {
    if (reduced || !root.current) return;
    const ctx = gsap.context(() => {
      const stages = gsap.utils.toArray<HTMLElement>(".stage");
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: () => "+=" + window.innerHeight * 2,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (s) => setStage(s.progress < 0.36 ? 0 : s.progress < 0.7 ? 1 : 2),
        },
      });
      tl.fromTo(".device", { rotateY: -18, rotateX: 8, scale: 1 }, { rotateY: 18, rotateX: 0, scale: 0.62, duration: 3 }, 0)
        .to(stages[0], { opacity: 0, y: -30, duration: 0.35 }, 0.75)
        .fromTo(stages[1], { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.35 }, 0.95)
        .to(stages[1], { opacity: 0, y: -30, duration: 0.35 }, 1.75)
        .fromTo(stages[2], { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.35 }, 1.95);
    }, root);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section id="hero" ref={root} className={reduced ? "hero static" : "hero"} aria-label="AG-SIE: lo que comen, lo que ganan y lo que te cuesta">
      <div className="stages">
        <div className="stage">
          <h1 className="word">Lo que comen.</h1>
          <p className="sub">Lectura de comederos <em>dos veces al día</em>, aunque en el corral no haya señal.</p>
        </div>
        <div className="stage" aria-hidden={!reduced && stage !== 1}>
          <p className="word">Lo que ganan.</p>
          <p className="sub">Báscula con la <em>merma de traslado</em> calculada contra el peso de origen.</p>
        </div>
        <div className="stage" aria-hidden={!reduced && stage !== 2}>
          <p className="word">Lo que te cuesta.</p>
          <p className="sub"><em>Costo por kilo ganado</em> por lote y por corral, al día.</p>
        </div>
      </div>

      <div className="stagewrap">
        <div className="device">
          {/* IMAGEN 1: hoy es una pantalla ilustrativa. Cámbienla por una captura
              real de la lectura de comederos en public/img/hero-comederos.png (4:3). */}
          <div className="device-screen">
            <Image src="/img/hero-comederos.png" alt="Pantalla de ejemplo: lectura de comederos de AG-SIE en tablet" fill priority sizes="(max-width: 768px) 90vw, 560px" style={{ objectFit: "cover" }} />
          </div>
        </div>
      </div>

      <div className="herofoot">
        <div>
          <p className="mute max-w-[48ch] text-[16px]">
            <b className="text-ink">AG-SIE</b> es el Sistema Integral de Engorda con asesoría operativa: recepción, báscula, planta, comederos, salud e inventario de tu corral en un solo hilo.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a className="btn btn-ac" href={waLink(CONFIG.MSG_DEFAULT)} target="_blank" rel="noopener">Agendar demo por WhatsApp</a>
            <a className="btn btn-ln" href="#recorrido">Ver cómo funciona · 2 min</a>
            <button className="btn btn-ln" onClick={openModal}>Probar el sistema</button>
          </div>
        </div>
        <div className="grid justify-items-end gap-3">
          <span className="mute text-[13px]">Pantalla ilustrativa con datos de ejemplo</span>
          <div className="dots" aria-hidden="true">
            {[0, 1, 2].map((i) => <i key={i} className={i === stage ? "on" : ""} />)}
          </div>
        </div>
      </div>
    </section>
  );
}
