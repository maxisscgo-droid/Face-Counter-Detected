"use client";

import { useState } from "react";
import FadeIn from "./FadeIn";
import { useUi } from "./UiProvider";
import { ESTADOS, MODS, OPS, TRIAL } from "@/lib/data";
import { CONFIG, waLink } from "@/lib/config";

const INTS = [...MODS.map((m) => m.n), TRIAL];

export default function Prueba() {
  const { ints, setInts } = useUi();
  const [nombre, setNombre] = useState("");
  const [rancho, setRancho] = useState("");
  const [estado, setEstado] = useState("");
  const [cabezas, setCabezas] = useState("");
  const [op, setOp] = useState(OPS[0]);
  const [edited, setEdited] = useState<string | null>(null);
  const [status, setStatus] = useState("");

  const trial = ints.includes(TRIAL);
  const mods = ints.filter((x) => x !== TRIAL);
  let auto = `Hola, ${nombre.trim() ? "soy " + nombre.trim() : "quiero información"}${rancho.trim() ? " de " + rancho.trim() : ""}${estado ? ` (${estado})` : ""}.`;
  auto += `\nMe interesa ${trial ? "una demo y acceso de prueba" : "agendar una demo"} de AG-SIE.`;
  if (op) auto += `\nTipo de operación: ${op}.`;
  if (cabezas) auto += `\nCabezas en corral: ${cabezas}.`;
  if (mods.length) auto += `\nMódulos de interés: ${mods.join(", ")}.`;
  auto += "\n¿Qué día podemos platicar?";
  const msg = edited ?? auto;

  const toggle = (x: string) => setInts((p) => (p.includes(x) ? p.filter((y) => y !== x) : [...p, x]));
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(msg);
      setStatus("Mensaje copiado.");
    } catch {
      setStatus("No se pudo copiar; selecciónalo y cópialo a mano.");
    }
  };

  return (
    <section id="prueba" className="band border-t rule">
      <div className="wrap grid gap-16 lg:grid-cols-[minmax(0,.85fr)_minmax(0,1.15fr)]">
        <FadeIn>
          <h2>Cuéntanos de tu engorda y te armamos la demo.</h2>
          <p className="lede mt-5">El mensaje para WhatsApp se escribe solo y lo puedes editar antes de enviarlo. Si quieres usar el sistema tú mismo, marca &quot;Acceso de prueba&quot;.</p>
        </FadeIn>
        <FadeIn>
          <form className="grid gap-7" noValidate onSubmit={(e) => e.preventDefault()}>
            <div className="grid gap-5 sm:grid-cols-2">
              <div><label htmlFor="f-nombre" className="mb-2 block text-[15px]">Tu nombre</label><input id="f-nombre" className="field" type="text" autoComplete="name" placeholder="Ej. Juan Pérez" value={nombre} onChange={(e) => setNombre(e.target.value)} /></div>
              <div><label htmlFor="f-rancho" className="mb-2 block text-[15px]">Rancho o empresa (opcional)</label><input id="f-rancho" className="field" type="text" placeholder="Ej. Engorda El Mezquite" value={rancho} onChange={(e) => setRancho(e.target.value)} /></div>
              <div><label htmlFor="f-estado" className="mb-2 block text-[15px]">Estado</label>
                <select id="f-estado" className="field" value={estado} onChange={(e) => setEstado(e.target.value)}>
                  <option value="">Selecciona</option>
                  {ESTADOS.map((s) => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div><label htmlFor="f-cabezas" className="mb-2 block text-[15px]">Cabezas en corral (aprox.)</label>
                <select id="f-cabezas" className="field" value={cabezas} onChange={(e) => setCabezas(e.target.value)}>
                  <option value="">Prefiero no decir</option>
                  {["Menos de 500", "500 a 2,000", "2,000 a 5,000", "Más de 5,000"].map((s) => <option key={s}>{s}</option>)}
                </select>
              </div>
            </div>
            <fieldset>
              <legend className="mb-3 text-[15px]">Tipo de operación</legend>
              <div className="flex flex-wrap gap-2">
                {OPS.map((o, i) => (
                  <label key={o} className="chip relative"><input type="radio" name="op" id={"op-" + i} value={o} checked={op === o} onChange={() => setOp(o)} /><span>{o}</span></label>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend className="mb-3 text-[15px]">Me interesa</legend>
              <div className="flex flex-wrap gap-2">
                {INTS.map((o, i) => (
                  <label key={o} className="chip relative"><input type="checkbox" id={"int-" + i} checked={ints.includes(o)} onChange={() => toggle(o)} /><span>{o}</span></label>
                ))}
              </div>
            </fieldset>
            <div>
              <div className="mb-2 flex items-center justify-between">
                <label htmlFor="f-msg" className="text-[15px]">Mensaje para WhatsApp</label>
                <button type="button" className="min-h-[44px] text-[15px] text-ac underline" onClick={() => setEdited(null)}>Volver a armar</button>
              </div>
              <textarea id="f-msg" className="field" rows={6} value={msg} onChange={(e) => setEdited(e.target.value)} />
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a className="btn btn-ac" href={waLink(msg)} target="_blank" rel="noopener">Enviar por WhatsApp</a>
              <button type="button" className="btn btn-ln" onClick={copy}>Copiar mensaje</button>
              <span className="mute text-[15px]" aria-live="polite">{status}</span>
            </div>
            <p className="mute -mt-3 text-[14px]">Se abre WhatsApp con tu mensaje. Si no se abre, escríbenos al {CONFIG.WA_DISPLAY}.</p>
          </form>
        </FadeIn>
      </div>
    </section>
  );
}
