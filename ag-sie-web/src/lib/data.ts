// Contenido de la página. Todo es genérico o simulado: sin clientes,
// proveedores, folios ni placas reales.

export const CMP: [string, string][] = [
  ["Báscula anota en libreta o ticket suelto", "Pre-folio listo antes de que llegue la jaula; la báscula calcula la merma"],
  ["La oficina pasa los pesos a Excel días después", "Cada pesada queda ligada al lote y a su contrato"],
  ["La planta lleva su propio control de batches", "Cada batch descuenta insumos del inventario"],
  ["Comederos en papel o de memoria", "Lectura en el corral, con o sin señal, dos servicios al día"],
  ["Enfermería registra aparte o no registra", "Tratamientos y aretes SINIIGA en el kardex del lote"],
  ["El costo real por kilo se sabe al cierre", "Costo por kilo ganado y conversión al día, por corral"],
];

export type SimInput = { id: string; l: string; u: string; min: number; max: number; step: number; v: number };
export const SIM: SimInput[] = [
  { id: "origen", l: "Peso en origen (lo que pagaste)", u: "kg/cabeza", min: 150, max: 400, step: 1, v: 250 },
  { id: "llegada", l: "Peso de llegada a tu báscula", u: "kg/cabeza", min: 140, max: 400, step: 1, v: 238 },
  { id: "costo", l: "Costo de la ración, tal como ofrecido", u: "MXN/kg", min: 3, max: 12, step: 0.1, v: 6.2 },
  { id: "consumo", l: "Consumo diario por cabeza", u: "kg/día", min: 5, max: 16, step: 0.1, v: 10 },
  { id: "gdp", l: "Ganancia diaria de peso", u: "kg/día", min: 0.6, max: 2.2, step: 0.01, v: 1.55 },
  { id: "dias", l: "Días en corral", u: "días", min: 60, max: 220, step: 1, v: 120 },
  { id: "cabezas", l: "Cabezas en el lote", u: "cabezas", min: 10, max: 1000, step: 10, v: 100 },
];

/**
 * IMÁGENES de los módulos: hoy son pantallas ilustrativas (ver ag-sie/mockups).
 * Cámbienlas por capturas reales y limpias del sistema con el mismo nombre
 * en public/img/, formato 16:10 (1600×1000 px).
 */
export const MODS = [
  {
    n: "Compras y recepción",
    img: "/img/compras.png",
    p: "Registra la compra antes de que llegue el ganado y recibe sin volver a capturar.",
    f: ["Pre-folios con origen, cabezas, peso y precio pactado", "Recepción global por lote o individual por cabeza", "Control de guías, facturas y certificados", "Merma de traslado contra el peso de origen"],
  },
  {
    n: "Báscula y calidad",
    img: "/img/bascula.png",
    p: "Cada pesada queda ligada a su contrato y el castigo por calidad se calcula solo.",
    f: ["Pesaje de ganado y de insumos en el mismo sistema", "Humedad, impurezas y daño contra lo pactado", "Descuentos con la fórmula del contrato", "Historial por proveedor para negociar con datos"],
  },
  {
    n: "Planta y comederos",
    img: "/img/planta.png",
    p: "Lo que se lee en el comedero se convierte en lo que se sirve en el siguiente servicio.",
    f: ["Lectura de comederos en dos servicios al día", "Captura sin señal; se sincroniza al volver", "Batches por fórmula con descuento de insumos", "Vista de escritorio para nutriólogo y gerente"],
  },
  {
    n: "Salud animal e inventarios",
    img: "/img/kardex.png",
    p: "Cada cabeza que entra, se enferma, se mueve o sale queda en el kardex del lote.",
    f: ["Reciba: aretes SINIIGA, vacunas y corral", "Enfermería con tratamiento, dosis y días de retiro", "Kardex: entradas, bajas, traspasos y ventas", "Inventario de medicamento ligado al consumo"],
  },
];

export const DAY = [
  { h: "5:30 am", n: "Lectura de comederos", w: "Corralero", c: "Recorre los corrales con el celular y califica cada comedero. Si no hay señal, las lecturas se guardan en el equipo.", v: "Sobrante por corral antes del primer servicio." },
  { h: "6:15 am", n: "Ajuste de ración", w: "Nutriólogo", c: "Revisa las lecturas desde la oficina y ajusta los kilos del servicio por corral.", v: "Pedido del servicio 1 enviado a la planta." },
  { h: "6:45 am", n: "Planta de alimentos", w: "Encargado de planta", c: "Prepara los batches según la fórmula de cada corral. Cada batch descuenta insumos.", v: "Toneladas servidas e inventario de insumos al momento." },
  { h: "9:00 am", n: "Llega una jaula", w: "Recepción", c: "El pre-folio ya tiene origen, cabezas y documentos. Solo se confirma lo que llegó.", v: "Documentos faltantes antes de descargar." },
  { h: "9:20 am", n: "Báscula", w: "Basculista", c: "Pesa el ganado global o por cabeza. El sistema compara contra el peso de origen.", v: "Merma de traslado por embarque y por proveedor." },
  { h: "10:00 am", n: "Reciba y SINIIGA", w: "Médico o vaquero", c: "Aretes, vacunas, desparasitación y asignación de corral, todo al kardex del lote.", v: "Existencia del lote y aretes registrados." },
  { h: "1:30 pm", n: "Servicio 2 y enfermería", w: "Corralero y enfermería", c: "Segundo servicio ajustado con la lectura de la tarde. Los animales tratados quedan con sus días de retiro.", v: "Tratamientos activos y días de retiro por cabeza." },
  { h: "6:00 pm", n: "Decisión", w: "Dueño o gerente", c: "Ve costo por kilo ganado, conversión y existencias por lote y corral, con el mismo dato que capturó el corral.", v: "Qué comprar, qué ajustar y qué lote está listo para venta." },
];

export const FAQ: [string, string][] = [
  ["¿Funciona si en el corral no hay señal?", "Sí. La lectura de comederos se captura en el equipo sin internet y se sincroniza cuando vuelve la señal."],
  ["¿Sirve si hago maquila de ganado ajeno?", "Sí. Cada lote lleva su dueño, su costo de alimento y su kardex, así puedes reportarle a cada cliente por separado."],
  ["¿Tengo que usar todos los módulos desde el inicio?", "No. Puedes empezar por el que más te duele hoy, por ejemplo báscula o comederos, y sumar los demás después."],
  ["¿Funciona con la báscula que ya tengo?", "Depende del equipo. Platícanos qué báscula usas y lo revisamos en la demo."],
  ["¿Qué incluye la asesoría?", "Acompañamiento operativo para que la información del sistema se use en decisiones: ración, compras, merma y salud. En la demo te explicamos cómo se trabaja."],
  ["¿Cuánto cuesta?", "Depende del tamaño de la operación y de los módulos. Te damos la cotización después de la demo, con tu caso."],
];

export const ESTADOS = ["Aguascalientes", "Baja California", "Baja California Sur", "Campeche", "Chiapas", "Chihuahua", "Ciudad de México", "Coahuila", "Colima", "Durango", "Estado de México", "Guanajuato", "Guerrero", "Hidalgo", "Jalisco", "Michoacán", "Morelos", "Nayarit", "Nuevo León", "Oaxaca", "Puebla", "Querétaro", "Quintana Roo", "San Luis Potosí", "Sinaloa", "Sonora", "Tabasco", "Tamaulipas", "Tlaxcala", "Veracruz", "Yucatán", "Zacatecas"];

export const OPS = ["Corral propio", "Maquila", "Asesoría", "Otro"];
export const TRIAL = "Acceso de prueba";
