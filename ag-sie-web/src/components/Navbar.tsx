"use client";

import { useState } from "react";
import Image from "next/image";
import { useUi } from "./UiProvider";
import { CONFIG, waLink } from "@/lib/config";

const LINKS = [
  ["#como-funciona", "Cómo funciona"],
  ["#modulos", "Módulos"],
  ["#diferenciador", "Diferenciador"],
  ["#proceso", "Proceso"],
  ["#prueba", "Prueba"],
  ["#faq", "Preguntas"],
];

export default function Navbar() {
  const { openModal } = useUi();
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b rule" style={{ background: "rgba(12,20,16,.86)", backdropFilter: "blur(10px)" }}>
      <div className="flex h-[72px] items-center gap-4" style={{ paddingInline: "max(6vw,16px)" }}>
        <a href="#hero" className="flex shrink-0 items-center gap-2" aria-label="AG-SIE inicio">
          <Image src="/brand/logo-ag-sie-claro.png" alt="AG-SIE" width={1426} height={438} priority className="h-[40px] w-auto" />
        </a>
        <nav className="ml-8 hidden items-center gap-7 text-[15px] lg:flex" aria-label="Secciones">
          {LINKS.map(([h, t]) => (
            <a key={h} className="mute hover:text-ink" href={h}>{t}</a>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <button className="btn btn-ln hidden sm:inline-flex" onClick={openModal}>Probar sistema</button>
          <a className="btn btn-ac hidden sm:inline-flex" href={waLink(CONFIG.MSG_DEFAULT)} target="_blank" rel="noopener">Demo por WhatsApp</a>
          <button className="btn btn-ln px-3 lg:hidden" aria-expanded={open} aria-controls="menu" aria-label="Abrir menú" onClick={() => setOpen((o) => !o)}>
            <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><path d="M3 6h16M3 11h16M3 16h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
          </button>
        </div>
      </div>
      {open && (
        <nav id="menu" className="border-t rule pb-4 lg:hidden" style={{ paddingInline: "max(6vw,16px)" }} aria-label="Secciones móvil">
          <div className="grid pt-2 text-[18px]" onClick={() => setOpen(false)}>
            {LINKS.map(([h, t]) => (
              <a key={h} className="py-3" href={h}>{t}</a>
            ))}
            <button className="btn btn-ln mt-2" onClick={openModal}>Probar sistema</button>
          </div>
        </nav>
      )}
    </header>
  );
}
