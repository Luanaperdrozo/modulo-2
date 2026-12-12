// =========================================================================
// PROYECTO INTEGRADOR - MÓDULO 2: MOTOR DE DATOS Y DECISIONES DE TURNOS
// Emprendimiento: sala de escape 
// =========================================================================

// 1. DICCIONARIO DE DATOS Y CONFIGURACIÓN INICIAL
const NOMBRE_NEGOCIO = "Sala de Escape";// NOMBRE_NEGOCIO - String

// Datos de la solicitud de reserva actual
let nombreCliente = "Marlene Gonzalez"; // nombreCliente - String
let cantidadPersonas = 5;// cantidadPersonas - Number
let servicioSeleccionado = ("sala de zombies " + cantidadPersonas + " personas");// servicioSeleccionado - String
let precioBaseServicio = 32000;// precioBaseServicio - Number
let cuposDisponiblesDia = 0; // cuposDisponiblesDia - Number
let agendaAbierta = true;// agendaAbierta - Boolean
let esClienteVIP = true;// esClienteVIP - Boolean
let precioTotal = precioBaseServicio * cantidadPersonas;

console.log(`====================================================`);
console.log(`BIENVENIDO A ${NOMBRE_NEGOCIO.toUpperCase()}`);
console.log(`Procesando solicitud de reserva para: ${nombreCliente}`);
console.log(`====================================================`);
 
// 2. REGLA DE NEGOCIO 1: EVALUACIÓN 
// DE DISPONIBILIDAD DE AGENDA:Si existen cupos disponibles para el día y la agenda de 
// la sala de escape se encuentra abierta, entonces la reserva se autoriza y 
// se descuenta un cupo. En caso contrario, la reserva se rechaza por falta de
//  disponibilidad.
let reservaAutorizada = false;

if (cuposDisponiblesDia > 0 && agendaAbierta === true) {
    reservaAutorizada = true;
    cuposDisponiblesDia--; // Reducimos un cupo por la reserva tomada
    console.log(`[ÉXITO] Reserva pre-autorizada. Cupos restantes para el día:
         ${cuposDisponiblesDia}`);
} else {
    console.log(`[RECHAZADO] No es posible reservar. Cupos agotados o agenda cerrada.`);
}

// 3. REGLA DE NEGOCIO 2: CÁLCULO DE DESCUENTOS Y TARIFA FINAL: 
// Si el grupo está compuesto por cinco personas o más, O el cliente posee categoría VIP, 
// entonces se aplica un descuento del 20% sobre el precio base.
// En caso contrario, se mantiene la tarifa estánda

if (reservaAutorizada === true) {
    let porcentajeDescuento = 0;

    // Descuento para grupos de 5 personas o más
    if (cantidadPersonas >= 5 || esClienteVIP === true) {
        porcentajeDescuento = 0.20;
        console.log(`[BENEFICIO] Se aplicó un 20% de descuento por grupo.`);
    } else {
        console.log(`[TARIFA ESTÁNDAR] No se registran descuentos aplicables.`);
    }


    // Cálculos matemáticos
    const precioTotal = precioBaseServicio * cantidadPersonas;
    const montoDescuento = precioTotal * porcentajeDescuento;
    const precioConDescuento = precioTotal - montoDescuento;
    const precioFinalTotal = precioConDescuento;

     // Muestra de resultados procesados con Template Literals
    console.log(`
----------------------------------------------------`);
    console.log(`RESUMEN DE FACTURACIÓN DE TURNO:`);
    console.log(`- Cliente: ${nombreCliente}`);
    console.log(`- Servicio: ${servicioSeleccionado}`);
    console.log(`- Precio Base: $${precioBaseServicio}`);
    console.log(`- Descuento Aplicado: -$${montoDescuento}`);
    console.log(`- TOTAL FINAL A PAGAR: $${precioFinalTotal}`);
    console.log(`----------------------------------------------------`);
} else {
    console.log(`Proceso finalizado sin emisión de cobro.`);
} 