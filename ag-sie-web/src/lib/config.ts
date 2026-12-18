/**
 * CONFIG · número real de WhatsApp.
 * Formato internacional sin "+" ni espacios. México: 52 + 10 dígitos.
 */
export const CONFIG = {
  WA_NUMBER: "526671260799", // número de WhatsApp de AG-SIE
  WA_DISPLAY: "+52 667 126 0799", // <-- texto visible del número
  MSG_DEFAULT:
    "Hola, me interesa agendar una demo de AG-SIE (Sistema Integral de Engorda). ¿Me pueden contactar?",
  MSG_FAQ: "Hola, tengo una pregunta sobre AG-SIE:",
};

export const waLink = (msg: string) =>
  `https://wa.me/${CONFIG.WA_NUMBER}?text=${encodeURIComponent(msg)}`;
