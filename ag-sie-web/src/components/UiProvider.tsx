"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { TRIAL } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

type Ui = {
  reduced: boolean;
  scrollTo: (selector: string) => void;
  modalOpen: boolean;
  openModal: () => void;
  closeModal: () => void;
  modI: number;
  setModI: (i: number) => void;
  dayI: number;
  setDayI: (i: number) => void;
  ints: string[];
  setInts: React.Dispatch<React.SetStateAction<string[]>>;
  requestTrial: () => void;
  tourOn: boolean;
  setTourOn: (on: boolean) => void;
};

const UiContext = createContext<Ui | null>(null);

export const useUi = () => {
  const ctx = useContext(UiContext);
  if (!ctx) throw new Error("useUi debe usarse dentro de <UiProvider>");
  return ctx;
};

const QUERY = "(prefers-reduced-motion: reduce)";
const subscribe = (cb: () => void) => {
  const mq = matchMedia(QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

export default function UiProvider({ children }: { children: React.ReactNode }) {
  const reduced = useSyncExternalStore(subscribe, () => matchMedia(QUERY).matches, () => false);
  const lenis = useRef<Lenis | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [modI, setModI] = useState(0);
  const [dayI, setDayI] = useState(0);
  const [ints, setInts] = useState<string[]>([]);
  const [tourOn, setTourOn] = useState(false);

  // Smooth scroll con Lenis, sincronizado con GSAP ScrollTrigger
  useEffect(() => {
    if (reduced) return;
    const l = new Lenis({ lerp: 0.1 });
    lenis.current = l;
    l.on("scroll", ScrollTrigger.update);
    const raf = (t: number) => l.raf(t * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(raf);
      l.destroy();
      lenis.current = null;
    };
  }, [reduced]);

  const scrollTo = useCallback(
    (selector: string) => {
      const el = document.querySelector<HTMLElement>(selector);
      if (!el) return;
      if (lenis.current) lenis.current.scrollTo(el, { offset: -80 });
      else el.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
    },
    [reduced],
  );

  // Las anclas internas (#seccion) pasan por Lenis
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      const href = a.getAttribute("href") ?? "";
      if (href.length < 2) return;
      e.preventDefault();
      scrollTo(href);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [scrollTo]);

  useEffect(() => {
    if (modalOpen) lenis.current?.stop();
    else lenis.current?.start();
  }, [modalOpen]);

  const value = useMemo<Ui>(
    () => ({
      reduced,
      scrollTo,
      modalOpen,
      openModal: () => setModalOpen(true),
      closeModal: () => setModalOpen(false),
      modI,
      setModI,
      dayI,
      setDayI,
      ints,
      setInts,
      // "Solicitar acceso" del modal: marca Acceso de prueba y lleva al formulario
      requestTrial: () => {
        setInts((p) => (p.includes(TRIAL) ? p : [...p, TRIAL]));
        scrollTo("#prueba");
        setTimeout(() => document.getElementById("f-nombre")?.focus({ preventScroll: true }), 60);
      },
      tourOn,
      setTourOn,
    }),
    [reduced, scrollTo, modalOpen, modI, dayI, ints, tourOn],
  );

  return <UiContext.Provider value={value}>{children}</UiContext.Provider>;
}
