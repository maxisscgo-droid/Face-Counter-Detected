import Image from "next/image";
import { CONFIG, waLink } from "@/lib/config";

// Año del copyright, fijado al construir el sitio
async function buildYear() {
  "use cache";
  return new Date().getFullYear();
}

export default async function Footer() {
  const year = await buildYear();
  return (
    <footer className="band border-t rule" style={{ paddingBlock: 64 }}>
      <div className="wrap flex flex-wrap justify-between gap-10">
        <div className="max-w-[52ch]">
          <Image src="/brand/logo-ag-sie-claro.png" alt="AG-SIE Productividad PYMP" width={1426} height={438} className="h-auto w-[220px]" />
          <p className="mute mt-4">Sistema Integral de Engorda con asesoría operativa, pensado para la engorda intensiva en México.</p>
          <p className="mute mt-6 text-[14px]">Las cifras, pantallas y escenarios de esta página son demostrativos y simulados. No corresponden a clientes, proveedores ni operaciones reales.</p>
        </div>
        <div>
          <p className="mute">WhatsApp: {CONFIG.WA_DISPLAY}</p>
          <a className="btn btn-ac mt-4" href={waLink(CONFIG.MSG_DEFAULT)} target="_blank" rel="noopener">Escribir por WhatsApp</a>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
            {[["#como-funciona", "Cómo funciona"], ["#modulos", "Módulos"], ["#simulador", "Simulador"], ["#proceso", "Proceso"], ["#faq", "Preguntas"]].map(([h, t]) => (
              <a key={h} className="mute hover:text-ink" href={h}>{t}</a>
            ))}
          </div>
          <p className="mute mt-6 text-[14px]">© {year} AG-SIE</p>
        </div>
      </div>
    </footer>
  );
}
