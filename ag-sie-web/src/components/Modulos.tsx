"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import FadeIn from "./FadeIn";
import { useUi } from "./UiProvider";
import { MODS } from "@/lib/data";
import { waLink } from "@/lib/config";

export default function Modulos() {
  const { modI, setModI } = useUi();
  const reduce = useReducedMotion();
  const m = MODS[modI];
  const onKey = (e: React.KeyboardEvent) => {
    if (!/Arrow(Up|Down|Left|Right)/.test(e.key)) return;
    e.preventDefault();
    const n = (modI + (/Down|Right/.test(e.key) ? 1 : MODS.length - 1)) % MODS.length;
    setModI(n);
    document.getElementById("mt-" + n)?.focus();
  };
  return (
    <section id="modulos" className="band border-t rule">
      <div className="wrap">
        <FadeIn><h2>Cuatro módulos, un mismo lote.</h2></FadeIn>
        <FadeIn><p className="lede mt-5">Usa los que necesites hoy. Todos comparten el mismo hilo de información.</p></FadeIn>
        <FadeIn className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <div role="tablist" aria-label="Módulos de AG-SIE" className="self-start border-t rule" onKeyDown={onKey}>
            {MODS.map((x, i) => (
              <button key={x.n} id={"mt-" + i} className="tab" role="tab" aria-selected={i === modI} aria-controls="mod-panel" tabIndex={i === modI ? 0 : -1} onClick={() => setModI(i)}>
                {x.n}
              </button>
            ))}
          </div>
          <motion.div
            key={modI}
            id="mod-panel"
            role="tabpanel"
            aria-labelledby={"mt-" + modI}
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <Image src={m.img} alt={`Pantalla de ejemplo de ${m.n} en AG-SIE`} width={1600} height={1000} sizes="(max-width: 1024px) 92vw, 680px" className="block h-auto w-full rounded-[14px]" style={{ border: "1px solid var(--line)" }} />
            <p className="mute mt-2 text-[14px]">Pantalla ilustrativa con datos de ejemplo.</p>
            <p className="mt-8 text-[20px]">{m.p}</p>
            <ul className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {m.f.map((x) => (
                <li key={x} className="flex gap-3"><span className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-ac" /><span className="mute">{x}</span></li>
              ))}
            </ul>
            <a className="btn btn-ln mt-8" href={waLink(`Hola, quiero ver en una demo el módulo de ${m.n} de AG-SIE.`)} target="_blank" rel="noopener">Ver este módulo en demo</a>
          </motion.div>
        </FadeIn>
      </div>
    </section>
  );
}
