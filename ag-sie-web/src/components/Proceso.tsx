"use client";

import Image from "next/image";
import FadeIn from "./FadeIn";
import { useUi } from "./UiProvider";
import { DAY } from "@/lib/data";

export default function Proceso() {
  const { dayI, setDayI } = useUi();
  const d = DAY[dayI];
  return (
    <section id="proceso" className="band border-t rule">
      <div className="wrap">
        <div className="grid items-end gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,380px)] md:gap-16">
          <div>
            <FadeIn><h2 className="max-w-[18ch]">Un día en el corral, sin perder el hilo.</h2></FadeIn>
            <FadeIn><p className="lede mt-5">Del primer recorrido de comederos a la decisión de la tarde. Toca cada hora para ver quién captura y qué ve el dueño.</p></FadeIn>
          </div>
          {/* IMAGEN 6: foto del corral (banco gratuito), recortada a 4:5 y ajustada de color.
              Para cambiarla, reemplaza public/img/corral.jpg con el mismo nombre. */}
          <FadeIn>
            <Image src="/img/corral.jpg" alt="Ganado comiendo en el comedero de un corral" width={854} height={1067} sizes="(max-width: 768px) 92vw, 380px" className="block h-auto w-full rounded-[14px]" />
          </FadeIn>
        </div>
        <FadeIn className="mt-16 grid gap-12 md:grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)]">
          <ol className="border-t rule">
            {DAY.map((x, i) => (
              <li key={x.h}>
                <button className="tl-btn" aria-current={i === dayI} onClick={() => setDayI(i)}><b>{x.h}</b><span>{x.n}</span></button>
              </li>
            ))}
          </ol>
          <div aria-live="polite" className="self-start md:sticky md:top-28">
            <p className="font-semibold text-ac">{d.h} · {d.w}</p>
            <h3 className="mt-3" style={{ fontSize: "clamp(34px,4vw,48px)" }}>{d.n}</h3>
            <p className="mt-5 text-[19px]">{d.c}</p>
            <p className="mute mt-8 text-[15px]">Lo que ve el dueño</p>
            <p className="mt-1 text-[19px] font-semibold">{d.v}</p>
            <div className="mt-8 h-1 rounded" style={{ background: "var(--line)" }}><div className="h-1 rounded bg-ac" style={{ width: ((dayI + 1) / DAY.length) * 100 + "%" }} /></div>
            <div className="mt-5 flex justify-between">
              <button className="btn btn-ln disabled:opacity-40" disabled={dayI === 0} onClick={() => setDayI(Math.max(0, dayI - 1))}>Anterior</button>
              <button className="btn btn-ln disabled:opacity-40" disabled={dayI === DAY.length - 1} onClick={() => setDayI(Math.min(DAY.length - 1, dayI + 1))}>Siguiente hora</button>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
