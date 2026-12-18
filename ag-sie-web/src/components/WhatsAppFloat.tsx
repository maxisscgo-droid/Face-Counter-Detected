import { CONFIG, waLink } from "@/lib/config";

/** Botón flotante de WhatsApp, solo en celular. */
export default function WhatsAppFloat() {
  return (
    <div className="fixed bottom-4 right-4 z-30 sm:hidden">
      <a className="btn btn-ac rounded-full px-5" style={{ boxShadow: "0 10px 30px -10px #000" }} href={waLink(CONFIG.MSG_DEFAULT)} target="_blank" rel="noopener">WhatsApp</a>
    </div>
  );
}
