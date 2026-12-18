Actúa como un Ingeniero de Software experto en JavaScript y automatización de negocios.

Necesito que adaptes y desarrolles la lógica principal de mi archivo `app.js` correspondiente a mi proyecto **Boardly**, un sistema de reservas de vuelos.

**Contexto del código de referencia:**

Te comparto un código que simula un proceso de reserva de vuelos. Quiero que tomes esa estructura como base y desarrolles una versión coherente con el funcionamiento de Boardly.

**Contexto de datos de entrada:**
- Declara una constante para el nombre comercial de la empresa (`NOMBRE_NEGOCIO`).
- Declara una constante para el porcentaje de IVA.
- Declara un array con las fechas disponibles para viajar.
- Declara variables mutables con `let` para simular los datos de una reserva: origen, destino, fecha de ida, fecha de vuelta, nombre del pasajero, documento, condición de cliente VIP, código de descuento, disponibilidad de agenda, asientos disponibles, precio base del servicio y servicio seleccionado.
- Podés incorporar otras variables necesarias para completar el proceso.

**Reglas lógicas de negocio (algoritmo):**

1. Mostrar un mensaje de bienvenida con el nombre del negocio y los datos del pasajero.
2. Validar la disponibilidad de la agenda y la cantidad de asientos disponibles.
3. Si existen asientos disponibles y la agenda está abierta, autorizar la reserva y descontar un asiento.
4. Si no hay disponibilidad, rechazar la reserva e informar el motivo.
5. Si la reserva fue autorizada, evaluar si el pasajero tiene beneficios VIP o un código de descuento válido.
6. Aplicar el porcentaje de descuento correspondiente.
7. Calcular el importe del descuento, el precio con descuento, el IVA y el precio final.
8. Mostrar un resumen de facturación con los datos del pasajero, origen, destino, fechas, servicio seleccionado, precio base, descuento, IVA y total final.
9. Si la reserva no fue autorizada, finalizar el proceso sin generar el cobro.

**Restricciones técnicas:**
- Utilizar JavaScript puro.
- Trabajar con `const` y `let`.
- Mantener la convención camelCase para las variables y constantes en MAYÚSCULAS cuando corresponda.
- Utilizar estructuras condicional



// RESPUESTA DE LA IA GEMINI

// ==========================================
// 1. CONSTANTES DEL NEGOCIO
// ==========================================
const NOMBRE_NEGOCIO = "Boardly";
const PORCENTAJE_IVA = 0.21; // 21%

const DESCUENTO_VIP = 0.15; // 15%
const CODIGOS_DESCUENTO = {
  BOARDLY10: 0.10, // 10%
  FLY20: 0.20      // 20%
};

// ==========================================
// 2. DATOS DE ENTRADA (SIMULACIÓN)
// ==========================================
const fechasDisponibles = [
  "2027-01-10",
  "2027-01-15",
  "2027-01-22",
  "2027-02-05",
  "2027-02-18"
];

let origen = "Buenos Aires (EZE)";
let destino = "Madrid (MAD)";
let fechaIda = "2027-01-15";
let fechaVuelta = "2027-02-05";

let nombrePasajero = "Lucía Fernández";
let documento = "35123456";
let esClienteVip = true;
let codigoDescuento = "BOARDLY10";

let agendaDisponible = true;
let asientosDisponibles = 4;
let precioBaseServicio = 850.00;
let servicioSeleccionado = "Vuelo Ida y Vuelta + Equipaje de Cabina";

// Variables auxiliares para el cálculo y estado
let reservaAutorizada = false;
let motivoRechazo = "";
let porcentajeDescuentoAplicado = 0;
let origenDescuento = "Sin descuento";
let importeDescuento = 0;
let subtotalConDescuento = 0;
let importeIva = 0;
let precioFinal = 0;

// ==========================================
// 3. BIENVENIDA
// ==========================================
console.log(`¡Bienvenido/a a ${NOMBRE_NEGOCIO}!`);
console.log(`Pasajero: ${nombrePasajero} | Documento: ${documento}`);
console.log("--------------------------------------------------");

// ==========================================
// 4. VALIDACIÓN DE DISPONIBILIDAD
// ==========================================
const fechaIdaValida = fechasDisponibles.includes(fechaIda);
const fechaVueltaValida = fechasDisponibles.includes(fechaVuelta);

if (!agendaDisponible) {
  motivoRechazo = "La agenda de reservas se encuentra cerrada.";
} else if (asientosDisponibles <= 0) {
  motivoRechazo = "No hay asientos disponibles para este vuelo.";
} else if (!fechaIdaValida || !fechaVueltaValida) {
  motivoRechazo = "Una o ambas fechas seleccionadas no están dentro de las fechas disponibles.";
} else if (fechaVuelta < fechaIda) {
  motivoRechazo = "La fecha de vuelta no puede ser anterior a la fecha de ida.";
} else {
  reservaAutorizada = true;
  asientosDisponibles -= 1;
}

// ==========================================
// 5. PROCESAMIENTO DE TARIFA O RECHAZO
// ==========================================
if (reservaAutorizada) {
  const codigoNormalizado = codigoDescuento ? codigoDescuento.trim().toUpperCase() : "";
  const descuentoCodigo = CODIGOS_DESCUENTO[codigoNormalizado] || 0;

  // Se evalúa VIP vs. código válido (se aplica el mayor beneficio sin duplicar)
  if (esClienteVip && descuentoCodigo > 0) {
    if (DESCUENTO_VIP >= descuentoCodigo) {
      porcentajeDescuentoAplicado = DESCUENTO_VIP;
      origenDescuento = "Beneficio VIP (priorizado sobre código)";
    } else {
      porcentajeDescuentoAplicado = descuentoCodigo;
      origenDescuento = `Código ${codigoNormalizado} (priorizado sobre VIP)`;
    }
  } else if (esClienteVip) {
    porcentajeDescuentoAplicado = DESCUENTO_VIP;
    origenDescuento = "Cliente VIP";
  } else if (descuentoCodigo > 0) {
    porcentajeDescuentoAplicado = descuentoCodigo;
    origenDescuento = `Código ${codigoNormalizado}`;
  }

  importeDescuento = precioBaseServicio * porcentajeDescuentoAplicado;
  subtotalConDescuento = precioBaseServicio - importeDescuento;
  importeIva = subtotalConDescuento * PORCENTAJE_IVA;
  precioFinal = subtotalConDescuento + importeIva;

  // Resumen de facturación
  console.log("RESERVA AUTORIZADA");
  console.log(`Pasajero: ${nombrePasajero} (Doc: ${documento})`);
  console.log(`Ruta: ${origen} -> ${destino}`);
  console.log(`Fechas: Ida ${fechaIda} | Vuelta ${fechaVuelta}`);
  console.log(`Servicio seleccionado: ${servicioSeleccionado}`);
  console.log(`Asientos restantes: ${asientosDisponibles}`);
  console.log("--------------------------------------------------");
  console.log(`Precio base:          USD ${precioBaseServicio.toFixed(2)}`);
  console.log(`Descuento (${origenDescuento}): -USD ${importeDescuento.toFixed(2)}`);
  console.log(`Subtotal c/ descuento: USD ${subtotalConDescuento.toFixed(2)}`);
  console.log(`IVA (${(PORCENTAJE_IVA * 100).toFixed(0)}%):            USD ${importeIva.toFixed(2)}`);
  console.log(`TOTAL FINAL:          USD ${precioFinal.toFixed(2)}`);
} else {
  console.log("RESERVA RECHAZADA");
  console.log(`Motivo: ${motivoRechazo}`);
  console.log("No se generó ningún cobro.");
}