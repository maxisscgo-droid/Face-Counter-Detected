/**
 * CONFIG · número real de WhatsApp.
 * Formato internacional sin "+" ni espacios. México: 52 + 10 dígitos.
 */
export const CONFIG = {
  WA_NUMBER: "5210000000000", // <-- PON AQUÍ EL NÚMERO REAL
  WA_DISPLAY: "+52 000 000 0000 (ejemplo)", // <-- texto visible del número
  MSG_DEFAULT:
    "Hola, me interesa agendar una demo de AG-SIE (Sistema Integral de Engorda). ¿Me pueden contactar?",
  MSG_FAQ: "Hola, tengo una pregunta sobre AG-SIE:",
};

export const waLink = (msg: string) =>
  `https://wa.me/${CONFIG.WA_NUMBER}?text=${encodeURIComponent(msg)}`;
