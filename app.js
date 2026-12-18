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