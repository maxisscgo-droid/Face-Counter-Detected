"use client";

import { useEffect, useRef, useState } from "react";
import { useUi } from "./UiProvider";
import { MODS } from "@/lib/data";

/** Modal "Probar el sistema" + barra del recorrido guiado. */
export default function ProbarModal() {
  const { modalOpen, closeModal, requestTrial, setModI, setDayI, scrollTo, tourOn, setTourOn } = useUi();
  const [step, setStep] = useState(0);
  const first = useRef<HTMLButtonElement>(null);
  const next = useRef<HTMLButtonElement>(null);

  const TOUR = [
    ...MODS.map((m, i) => ({ go: () => { setModI(i); scrollTo("#modulos"); }, t: `${m.n}: ${m.p}` })),
    { go: () => { setDayI(4); scrollTo("#proceso"); }, t: "Un día en el corral: la báscula calcula la merma al momento." },
    { go: () => scrollTo("#simulador"), t: "Mueve el simulador y ve cuánto pesa la merma en tu costo por kilo." },
    { go: () => scrollTo("#prueba"), t: "Listo. Arma tu mensaje y agenda la demo por WhatsApp." },
  ];

  useEffect(() => {
    if (!modalOpen) return;
    const prev = document.activeElement as HTMLElement | null;
    first.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeModal();
    addEventListener("keydown", onKey);
    return () => {
      removeEventListener("keydown", onKey);
      prev?.focus?.({ preventScroll: true });
    };
  }, [modalOpen, closeModal]);

  const show = (i: number) => {
    setStep(i);
    TOUR[i].go();
  };

  return (
    <>
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="modal-title">
          <div className="absolute inset-0" style={{ background: "rgba(0,0,0,.72)" }} onClick={closeModal} />
          <div className="relative w-full max-w-[640px] rounded-[18px] border rule bg-bg p-7 md:p-10">
            <button className="btn absolute right-3 top-3 px-3" onClick={closeModal} aria-label="Cerrar">
              <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
            </button>
            <h2 id="modal-title" className="pr-10" style={{ fontSize: 40 }}>Prueba AG-SIE</h2>
            <div className="mt-8 border-t rule">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b rule py-6">
                <div className="max-w-[34ch]"><h3 style={{ fontSize: 26 }}>Recorrido guiado</h3><p className="mute mt-1 text-[16px]">Dos minutos por los módulos y un día en el corral.</p></div>
                <button ref={first} className="btn btn-ln" onClick={() => { closeModal(); setTourOn(true); show(0); setTimeout(() => next.current?.focus({ preventScroll: true }), 50); }}>Empezar recorrido</button>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4 py-6">
                <div className="max-w-[34ch]"><h3 style={{ fontSize: 26 }}>Acceso de prueba</h3><p className="mute mt-1 text-[16px]">Un usuario con datos de demostración para que lo uses tú.</p></div>
                <button className="btn btn-ac" onClick={() => { closeModal(); requestTrial(); }}>Solicitar acceso</button>
              </div>
            </div>
          </div>
        </div>
      )}
      {tourOn && (
        <div className="fixed bottom-4 left-1/2 z-40 w-[min(560px,calc(100%-32px))] -translate-x-1/2 rounded-[14px] bg-bg p-4" style={{ border: "1.5px solid var(--ac)", boxShadow: "0 20px 40px -10px #000" }} role="status">
          <p className="text-[14px] text-ac">Recorrido guiado · {step + 1} de {TOUR.length}</p>
          <p className="mt-1 font-semibold">{TOUR[step].t}</p>
          <div className="mt-3 flex justify-end gap-2">
            <button className="btn btn-ln" onClick={() => setTourOn(false)}>Salir</button>
            <button ref={next} className="btn btn-ac" onClick={() => (step < TOUR.length - 1 ? show(step + 1) : setTourOn(false))}>{step < TOUR.length - 1 ? "Siguiente" : "Terminar"}</button>
          </div>
        </div>
      )}
    </>
  );
}
