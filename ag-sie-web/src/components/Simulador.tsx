"use client";

import { useState } from "react";
import FadeIn from "./FadeIn";
import { SIM, type SimInput } from "@/lib/data";

const money = (n: number) => "$" + Math.round(n).toLocaleString("es-MX");
const money2 = (n: number) => "$" + n.toLocaleString("es-MX", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const fmt = (s: SimInput, v: number) =>
  (s.step < 1 ? v.toLocaleString("es-MX", { minimumFractionDigits: s.step < 0.1 ? 2 : 1 }) : v.toLocaleString("es-MX")) + " " + s.u;

/** Estimación educativa del costo de alimentación por kilo ganado. */
export default function Simulador() {
  const [v, setV] = useState<Record<string, number>>(() => Object.fromEntries(SIM.map((s) => [s.id, s.v])));
  const set = (id: string, n: number) =>
    setV((p) => {
      const next = { ...p, [id]: n };
      if (next.llegada > next.origen) next.llegada = next.origen;
      return next;
    });

  const merma = v.origen - v.llegada;
  const alim = v.consumo * v.costo * v.dias;
  const kg = v.gdp * v.dias;
  const neto = kg - merma;
  const ckg = alim / kg;
  const real = neto > 0 ? alim / neto : NaN;
  const ok = Number.isFinite(real);
  const top = Math.max(ckg, ok ? real : ckg);

  return (
    <section id="simulador" className="band border-t rule">
      <div className="wrap grid gap-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <FadeIn>
          <h2>¿Cuánto te cuesta cada kilo ganado?</h2>
          <p className="lede mt-5">Mueve los valores de tu operación. Es una estimación educativa del costo de alimentación, no una cotización.</p>
          <div className="mt-10 grid gap-2">
            {SIM.map((s) => (
              <div key={s.id}>
                <div className="flex justify-between gap-3 text-[16px]">
                  <label htmlFor={"s-" + s.id}>{s.l}</label>
                  <output htmlFor={"s-" + s.id} className="whitespace-nowrap font-semibold text-ac">{fmt(s, v[s.id])}</output>
                </div>
                <input id={"s-" + s.id} className="range" type="range" min={s.min} max={s.max} step={s.step} value={v[s.id]} onChange={(e) => set(s.id, +e.target.value)} />
              </div>
            ))}
          </div>
        </FadeIn>
        <FadeIn className="self-start lg:sticky lg:top-28">
          <p className="mute">Costo de alimento por kilo ganado, sobre el peso que pagaste</p>
          <p className="mt-3 font-head font-bold leading-none text-ac" style={{ fontSize: "clamp(72px,10vw,128px)" }}>{ok ? money2(real) : "n/d"}</p>
          <p className="mute">MXN por kilo</p>
          <div className="mt-10 grid gap-5">
            <div>
              <div className="flex justify-between text-[16px]"><span>Sin contar la merma</span><b>{money2(ckg)}</b></div>
              <div className="mt-2 h-2 rounded" style={{ background: "var(--line)" }}><div className="h-2 rounded" style={{ background: "var(--mute)", width: (ckg / top) * 100 + "%" }} /></div>
            </div>
            <div>
              <div className="flex justify-between text-[16px]"><span>Contando la merma de traslado</span><b className="text-ac">{ok ? money2(real) : "n/d"}</b></div>
              <div className="mt-2 h-2 rounded" style={{ background: "var(--line)" }}><div className="h-2 rounded bg-ac" style={{ width: (ok ? (real / top) * 100 : 100) + "%" }} /></div>
            </div>
          </div>
          <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 border-t rule pt-8">
            <div><dt className="mute text-[15px]">Merma de traslado</dt><dd className="mt-1 font-head text-4xl font-bold">{((merma / v.origen) * 100).toLocaleString("es-MX", { maximumFractionDigits: 1 })}% · {merma} kg</dd></div>
            <div><dt className="mute text-[15px]">Conversión, tal como ofrecido</dt><dd className="mt-1 font-head text-4xl font-bold">{(v.consumo / v.gdp).toLocaleString("es-MX", { maximumFractionDigits: 2 })}</dd></div>
            <div><dt className="mute text-[15px]">Días para recuperar la merma</dt><dd className="mt-1 font-head text-4xl font-bold">{(merma / v.gdp).toLocaleString("es-MX", { maximumFractionDigits: 1 })}</dd></div>
            <div><dt className="mute text-[15px]">Costo de la merma en el lote</dt><dd className="mt-1 font-head text-4xl font-bold text-ac">{money(merma * ckg * v.cabezas)}</dd></div>
          </dl>
          <p className="mute mt-10 text-[14px]">Alimento por cabeza (consumo × costo × días) entre kilos ganados. &quot;Sobre el peso pagado&quot; descuenta los kilos de merma. Valores iniciales de ejemplo.</p>
        </FadeIn>
      </div>
    </section>
  );
}
