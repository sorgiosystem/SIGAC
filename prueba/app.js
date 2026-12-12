// =========================================================================
// ESTADO INICIAL EXTRAÍDO DEL DOCUMENTO PDF (HAXCON-MSA-3/MO-EQ-26/1)
// =========================================================================
const INITIAL_STATE = {
  sheetsUrl: "",
  parametros: {
    tarifaHora: 110.19,
    equiposServicio: 5,
    horasPorEquipoDia: 24,
    topeGastoPct: 50.0,
    imprevistosPct: 5.0,
    inicioPeriodo: "06/11/2026",
    finPeriodo: "30/11/2026",
    diasPeriodo: 25,
    fechaCorte: "28/11/2026",
    impuestosPct: 0.0,
    distGasto: 50.0,
    distCompromiso: 25.0,
    distUtilidad: 25.0
  },
  presupuesto: [
    // 3.1 Personal operativo (Subtotal: 28,660.00)
    { id: 1, sec: "3.1", concepto: "Supervisores", tipo: "Mensual", unidad: "Persona", cant: 2, veces: 44, costo: 60.00, estado: "" },
    { id: 2, sec: "3.1", concepto: "Alimentación de supervisores", tipo: "Mensual", unidad: "Persona", cant: 2, veces: 13, costo: 0, estado: "" },
    { id: 3, sec: "3.1", concepto: "Choferes / operadores", tipo: "Mensual", unidad: "Persona", cant: 10, veces: 13, costo: 45.00, estado: "" },
    { id: 4, sec: "3.1", concepto: "Ayudantes/Operador Vacum", tipo: "Mensual", unidad: "Persona", cant: 10, veces: 13, costo: 35.00, estado: "" },
    { id: 5, sec: "3.1", concepto: "Electromecanico", tipo: "Mensual", unidad: "Persona", cant: 4, veces: 13, costo: 45.00, estado: "" },
    { id: 6, sec: "3.1", concepto: "Ayudantes de mecánica", tipo: "Mensual", unidad: "Persona", cant: 4, veces: 13, costo: 35.00, estado: "" },
    { id: 7, sec: "3.1", concepto: "Alimentación física del personal foráneo", tipo: "Diario", unidad: "Persona", cant: 14, veces: 25, costo: 24.60, estado: "" },
    { id: 8, sec: "3.1", concepto: "Estipendio de alimentación del personal local", tipo: "Diario", unidad: "Persona", cant: 7, veces: 22, costo: 5.00, estado: "Confirmado" },

    // 3.2 Personal administrativo y de coordinación (Subtotal: 10,300.00)
    { id: 9, sec: "3.2", concepto: "Coordinador General", tipo: "Mensual", unidad: "Persona", cant: 1, veces: 1, costo: 1900.00, estado: "" },
    { id: 10, sec: "3.2", concepto: "Coordinador de Operaciones", tipo: "Mensual", unidad: "Persona", cant: 1, veces: 1, costo: 1700.00, estado: "" },
    { id: 11, sec: "3.2", concepto: "Cordinador de Gestion", tipo: "Mensual", unidad: "Persona", cant: 1, veces: 1, costo: 1500.00, estado: "" },
    { id: 12, sec: "3.2", concepto: "Administrador de Contrato", tipo: "Mensual", unidad: "Persona", cant: 1, veces: 1, costo: 1000.00, estado: "" },
    { id: 13, sec: "3.2", concepto: "Inspectores SIAHO / HSE", tipo: "Mensual", unidad: "Persona", cant: 1, veces: 1, costo: 1200.00, estado: "" },
    { id: 14, sec: "3.2", concepto: "Analista de RR. HH.", tipo: "Mensual", unidad: "Persona", cant: 1, veces: 1, costo: 1000.00, estado: "" },
    { id: 15, sec: "3.2", concepto: "Asistente operativo de campo", tipo: "Mensual", unidad: "Persona", cant: 1, veces: 1, costo: 800.00, estado: "" },
    { id: 16, sec: "3.2", concepto: "Bono de alimentación del personal administrativo", tipo: "Mensual", unidad: "Persona", cant: 6, veces: 1, costo: 0, estado: "" },
    { id: 17, sec: "3.2", concepto: "Operadores Integrales", tipo: "Mensual", unidad: "Persona", cant: 2, veces: 20, costo: 30.00, estado: "" },

    // 3.3 Alojamiento y vivienda (Subtotal: 16,470.00)
    { id: 18, sec: "3.3", concepto: "Acondicionamiento de la vivienda asignada por PDVSA", tipo: "Arranque", unidad: "Global", cant: 1, veces: 1, costo: 2000.00, estado: "" },
    { id: 19, sec: "3.3", concepto: "Habilitación de la segunda vivienda (convenio 1 x 1)", tipo: "Arranque", unidad: "Global", cant: 1, veces: 1, costo: 2000.00, estado: "" },
    { id: 20, sec: "3.3", concepto: "Hospedaje de Coordinacion en Campo", tipo: "Diario", unidad: "Cama", cant: 1, veces: 28, costo: 50.00, estado: "" },
    { id: 21, sec: "3.3", concepto: "Punto de Operacion Maturin (Oficina)", tipo: "Mensual", unidad: "Mes", cant: 1, veces: 1, costo: 7920.00, estado: "" },
    { id: 22, sec: "3.3", concepto: "Hospedaje Personal Operativo Foraneo (Cama)", tipo: "Diario", unidad: "Cama", cant: 14, veces: 25, costo: 9.00, estado: "" },

    // 3.4 Transporte y logística (Subtotal: 10,547.00)
    { id: 23, sec: "3.4", concepto: "Mantenimiento menor preventivo p/vehiculos (aceites-refrigerantes-etc)", tipo: "Mensual", unidad: "Mes", cant: 1, veces: 1, costo: 500.00, estado: "" },
    { id: 24, sec: "3.4", concepto: "Logistica Puesto de Comando", tipo: "Mensual", unidad: "Mes", cant: 1, veces: 1, costo: 280.00, estado: "" },
    { id: 25, sec: "3.4", concepto: "Combustible del vehículos de logística", tipo: "Mensual", unidad: "Litro", cant: 100, veces: 22, costo: 0.50, estado: "" },
    { id: 26, sec: "3.4", concepto: "Traslado de personal / cambio de guardia", tipo: "Diario", unidad: "Día", cant: 1, veces: 20, costo: 250.00, estado: "" },
    { id: 27, sec: "3.4", concepto: "Traslado de los camiones desde el Zulia hasta la base", tipo: "Arranque", unidad: "Equipo", cant: 1, veces: 1, costo: 3000.00, estado: "Por confirmar" },
    { id: 28, sec: "3.4", concepto: "Hidratación: Agua, hielo, vasos", tipo: "Mensual", unidad: "Día", cant: 1, veces: 23, costo: 29.00, estado: "" },

    // 3.5 Camiones vacuum (Subtotal: 104,360.00 -> Gasoil 99,360 + Mant 5,000)
    { id: 29, sec: "3.5", concepto: "Combustible GASOIL", tipo: "Mensual", unidad: "Litro", cant: 3600, veces: 23, costo: 1.20, estado: "Confirmado" },
    { id: 30, sec: "3.5", concepto: "Mantenimiento preventivo y repuestos", tipo: "Mensual", unidad: "Equipo", cant: 5, veces: 1, costo: 1000.00, estado: "Confirmado" },

    // 3.6 Seguridad y equipo de protección (SIAHO) (Subtotal: 7,750.00)
    { id: 31, sec: "3.6", concepto: "Máscara de cartucho", tipo: "Arranque", unidad: "Unidad", cant: 20, veces: 1, costo: 30.00, estado: "Confirmado" },
    { id: 32, sec: "3.6", concepto: "Cartuchos de reposición", tipo: "Mensual", unidad: "Unidad", cant: 80, veces: 1, costo: 20.00, estado: "Confirmado" },
    { id: 33, sec: "3.6", concepto: "Mascarillas normales", tipo: "Mensual", unidad: "Unidad", cant: 100, veces: 1, costo: 2.00, estado: "Confirmado" },
    { id: 34, sec: "3.6", concepto: "Braga con logo HAXCON - Inverazulca", tipo: "Arranque", unidad: "Unidad", cant: 30, veces: 1, costo: 50.00, estado: "Confirmado" },
    { id: 35, sec: "3.6", concepto: "Casco (logo preferible, no obligatorio)", tipo: "Arranque", unidad: "Unidad", cant: 30, veces: 1, costo: 30.00, estado: "Confirmado" },
    { id: 36, sec: "3.6", concepto: "Botas de goma de caña larga", tipo: "Arranque", unidad: "Par", cant: 30, veces: 1, costo: 50.00, estado: "Confirmado" },
    { id: 37, sec: "3.6", concepto: "Guantes de neopreno", tipo: "Mensual", unidad: "Par", cant: 100, veces: 1, costo: 10.00, estado: "Confirmado" },
    { id: 38, sec: "3.6", concepto: "Guantes de tela y carnaza; guantes carolina", tipo: "Mensual", unidad: "Par", cant: 100, veces: 1, costo: 3.00, estado: "Confirmado" },
    { id: 39, sec: "3.6", concepto: "Carnet de identificación HAXCON - Inverazulca", tipo: "Arranque", unidad: "Unidad", cant: 30, veces: 1, costo: 5.00, estado: "Confirmado" },

    // 3.7 Gastos varios (Subtotal: 2,885.60)
    { id: 40, sec: "3.7", concepto: "Gastos por reembolsar", tipo: "Arranque", unidad: "Global", cant: 1, veces: 1, costo: 885.60, estado: "Confirmado" },
    { id: 41, sec: "3.7", concepto: "Traslados Viaticos Nacionales", tipo: "Mensual", unidad: "Global", cant: 1, veces: 1, costo: 1000.00, estado: "Confirmado" },
    { id: 42, sec: "3.7", concepto: "Otros Gastos Representativos", tipo: "Mensual", unidad: "Unidad", cant: 1, veces: 1, costo: 1000.00, estado: "Confirmado" },
    { id: 43, sec: "3.7", concepto: "Renglón adicional 40 (Arranque)", tipo: "Arranque", unidad: "Unidad", cant: 1, veces: 1, costo: 0, estado: "Confirmado" }
  ],
  registroDiario: [
    { fecha: "06/11/2026", eqProy: 5, hrsEqProy: 24, eqReal: 0, hrsReal: 0, r1: 0, r2: 0, r3: 0, r4: 0, r5: 0, r6: 0, r7: 0, r8: 0, r9: 0, obs: "" },
    { fecha: "07/11/2026", eqProy: 5, hrsEqProy: 24, eqReal: 0, hrsReal: 0, r1: 0, r2: 0, r3: 0, r4: 0, r5: 0, r6: 0, r7: 0, r8: 0, r9: 0, obs: "" },
    { fecha: "08/11/2026", eqProy: 5, hrsEqProy: 24, eqReal: 0, hrsReal: 0, r1: 0, r2: 0, r3: 0, r4: 0, r5: 0, r6: 0, r7: 0, r8: 0, r9: 0, obs: "" },
    { fecha: "09/11/2026", eqProy: 5, hrsEqProy: 24, eqReal: 0, hrsReal: 0, r1: 0, r2: 0, r3: 0, r4: 0, r5: 0, r6: 0, r7: 0, r8: 0, r9: 0, obs: "" },
    { fecha: "10/11/2026", eqProy: 5, hrsEqProy: 24, eqReal: 4, hrsReal: 54.0, r1: 0, r2: 0, r3: 15.00, r4: 0, r5: 0, r6: 0, r7: 0, r8: 0, r9: 0, obs: "" },
    { fecha: "11/11/2026", eqProy: 5, hrsEqProy: 24, eqReal: 4, hrsReal: 84.0, r1: 0, r2: 0, r3: 0, r4: 0, r5: 0, r6: 0, r7: 0, r8: 0, r9: 0, obs: "" },
    { fecha: "12/11/2026", eqProy: 5, hrsEqProy: 24, eqReal: 5, hrsReal: 108.0, r1: 0, r2: 0, r3: 0, r4: 0, r5: 0, r6: 0, r7: 0, r8: 0, r9: 0, obs: "" },
    { fecha: "13/11/2026", eqProy: 5, hrsEqProy: 24, eqReal: 5, hrsReal: 96.0, r1: 0, r2: 0, r3: 0, r4: 0, r5: 0, r6: 0, r7: 0, r8: 0, r9: 0, obs: "" },
    { fecha: "14/11/2026", eqProy: 5, hrsEqProy: 24, eqReal: 5, hrsReal: 108.0, r1: 0, r2: 0, r3: 1420.00, r4: 0, r5: 0, r6: 0, r7: 0, r8: 0, r9: 0, obs: "" },
    { fecha: "15/11/2026", eqProy: 5, hrsEqProy: 24, eqReal: 5, hrsReal: 108.0, r1: 0, r2: 0, r3: 0, r4: 0, r5: 0, r6: 0, r7: 0, r8: 0, r9: 0, obs: "" },
    { fecha: "16/11/2026", eqProy: 5, hrsEqProy: 24, eqReal: 5, hrsReal: 108.0, r1: 0, r2: 0, r3: 0, r4: 0, r5: 0, r6: 0, r7: 0, r8: 0, r9: 0, obs: "" },
    { fecha: "17/11/2026", eqProy: 5, hrsEqProy: 24, eqReal: 5, hrsReal: 108.0, r1: 0, r2: 0, r3: 35.00, r4: 0, r5: 0, r6: 0, r7: 0, r8: 0, r9: 0, obs: "" },
    { fecha: "18/11/2026", eqProy: 5, hrsEqProy: 24, eqReal: 4, hrsReal: 96.0, r1: 0, r2: 0, r3: 0, r4: 0, r5: 0, r6: 0, r7: 0, r8: 0, r9: 0, obs: "" },
    { fecha: "19/11/2026", eqProy: 5, hrsEqProy: 24, eqReal: 5, hrsReal: 108.0, r1: 0, r2: 0, r3: 0, r4: 0, r5: 0, r6: 0, r7: 0, r8: 0, r9: 0, obs: "" },
    { fecha: "20/11/2026", eqProy: 5, hrsEqProy: 24, eqReal: 4, hrsReal: 84.0, r1: 0, r2: 0, r3: 0, r4: 0, r5: 0, r6: 0, r7: 0, r8: 0, r9: 0, obs: "" },
    { fecha: "21/11/2026", eqProy: 5, hrsEqProy: 24, eqReal: 4, hrsReal: 96.0, r1: 0, r2: 0, r3: 0, r4: 0, r5: 0, r6: 0, r7: 0, r8: 0, r9: 0, obs: "" },
    { fecha: "22/11/2026", eqProy: 5, hrsEqProy: 24, eqReal: 4, hrsReal: 96.0, r1: 0, r2: 0, r3: 0, r4: 0, r5: 0, r6: 0, r7: 0, r8: 0, r9: 0, obs: "" },
    { fecha: "23/11/2026", eqProy: 5, hrsEqProy: 24, eqReal: 4, hrsReal: 36.0, r1: 0, r2: 0, r3: 936.00, r4: 0, r5: 0, r6: 0, r7: 0, r8: 0, r9: 0, obs: "" },
    { fecha: "24/11/2026", eqProy: 5, hrsEqProy: 24, eqReal: 0, hrsReal: 0, r1: 0, r2: 0, r3: 0, r4: 0, r5: 0, r6: 0, r7: 0, r8: 0, r9: 0, obs: "" },
    { fecha: "25/11/2026", eqProy: 5, hrsEqProy: 24, eqReal: 0, hrsReal: 0, r1: 0, r2: 0, r3: 0, r4: 0, r5: 0, r6: 0, r7: 0, r8: 0, r9: 0, obs: "" },
    { fecha: "26/11/2026", eqProy: 5, hrsEqProy: 24, eqReal: 0, hrsReal: 0, r1: 0, r2: 0, r3: 0, r4: 0, r5: 0, r6: 0, r7: 0, r8: 0, r9: 0, obs: "" },
    { fecha: "27/11/2026", eqProy: 5, hrsEqProy: 24, eqReal: 0, hrsReal: 0, r1: 0, r2: 0, r3: 0, r4: 0, r5: 0, r6: 0, r7: 0, r8: 0, r9: 0, obs: "" },
    { fecha: "28/11/2026", eqProy: 5, hrsEqProy: 24, eqReal: 0, hrsReal: 0, r1: 0, r2: 0, r3: 0, r4: 0, r5: 0, r6: 0, r7: 0, r8: 0, r9: 0, obs: "" },
    { fecha: "29/11/2026", eqProy: 5, hrsEqProy: 24, eqReal: 0, hrsReal: 0, r1: 0, r2: 0, r3: 0, r4: 0, r5: 0, r6: 0, r7: 0, r8: 0, r9: 0, obs: "" },
    { fecha: "30/11/2026", eqProy: 5, hrsEqProy: 24, eqReal: 0, hrsReal: 0, r1: 0, r2: 0, r3: 0, r4: 0, r5: 0, r6: 0, r7: 0, r8: 0, r9: 0, obs: "" }
  ]
};

const STORAGE_KEY = "haxcon_rentabilidad_v1";
let state = loadState();
let charts = {};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(INITIAL_STATE);
    return { ...structuredClone(INITIAL_STATE), ...JSON.parse(raw) };
  } catch {
    return structuredClone(INITIAL_STATE);
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

// Helpers de formato y fechas
const fmtUSD = (v) => {
  const n = Number(v || 0);
  const sign = n < 0 ? "-" : "";
  return sign + "$" + Math.abs(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
};
const fmtNum = (v, d = 1) => Number(v || 0).toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
const fmtPct = (v) => (v == null || !isFinite(v) ? "-" : (Number(v) * 100).toFixed(1) + "%");

function isoToDmy(iso) {
  if (!iso) return "";
  if (iso.includes("/")) return iso;
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
}

function dmyToIso(dmy) {
  if (!dmy) return "";
  if (dmy.includes("-")) return dmy.slice(0, 10);
  const [d, m, y] = dmy.split("/");
  return `${y}-${m}-${d}`;
}

// Cálculos de Presupuesto y Rubros
function calcularPresupuesto() {
  const rubrosMeta = [
    { num: 1, sec: "3.1", nombre: "Personal operativo", pres: 0, real: 0 },
    { num: 2, sec: "3.2", nombre: "Personal administrativo y de coordinación", pres: 0, real: 0 },
    { num: 3, sec: "3.3", nombre: "Alojamiento y vivienda", pres: 0, real: 0 },
    { num: 4, sec: "3.4", nombre: "Transporte y logística", pres: 0, real: 0 },
    { num: 5, sec: "3.5", nombre: "Combustible gasoil de camiones", pres: 0, real: 0 },
    { num: 6, sec: "3.5", nombre: "Mantenimiento y repuestos de camiones", pres: 0, real: 0 },
    { num: 7, sec: "3.6", nombre: "Seguridad y EPP (SIAHO)", pres: 0, real: 0 },
    { num: 8, sec: "3.7", nombre: "Gastos varios", pres: 0, real: 0 },
    { num: 9, sec: "IMP", nombre: "Imprevistos", pres: 0, real: 0 }
  ];

  let subtotal = 0;
  state.presupuesto.forEach((item) => {
    const tot = (Number(item.cant) || 0) * (Number(item.veces) || 0) * (Number(item.costo) || 0);
    subtotal += tot;
    if (item.sec === "3.1") rubrosMeta[0].pres += tot;
    else if (item.sec === "3.2") rubrosMeta[1].pres += tot;
    else if (item.sec === "3.3") rubrosMeta[2].pres += tot;
    else if (item.sec === "3.4") rubrosMeta[3].pres += tot;
    else if (item.sec === "3.5") {
      const esGasoil = item.concepto.toLowerCase().includes("gasoil");
      if (esGasoil) rubrosMeta[4].pres += tot;
      else rubrosMeta[5].pres += tot;
    } else if (item.sec === "3.6") rubrosMeta[6].pres += tot;
    else if (item.sec === "3.7") rubrosMeta[7].pres += tot;
  });

  const imprevistos = subtotal * ((Number(state.parametros.imprevistosPct) || 0) / 100);
  rubrosMeta[8].pres = imprevistos;
  const totalPresupuesto = subtotal + imprevistos;
  const dias = Math.max(1, Number(state.parametros.diasPeriodo) || state.registroDiario.length || 1);
  const gastoDiarioProy = totalPresupuesto / dias;

  return { subtotal, imprevistos, totalPresupuesto, gastoDiarioProy, rubrosMeta };
}

// Cálculos de Registro Diario y Acumulado
function calcularSerieDiaria() {
  const presInfo = calcularPresupuesto();
  const tarifa = Number(state.parametros.tarifaHora) || 0;
  const topePct = (Number(state.parametros.topeGastoPct) || 50) / 100;

  let factProyAcum = 0, gastoProyAcum = 0, utilProyAcum = 0;
  let factRealAcum = 0, gastoRealAcum = 0, utilRealAcum = 0;
  let hrsEqProyTotal = 0;

  return state.registroDiario.map((d) => {
    const hrsEqProy = (Number(d.eqProy) || 0) * (Number(d.hrsEqProy) || 0);
    hrsEqProyTotal += hrsEqProy;
    const factProy = hrsEqProy * tarifa;
    const gastoProy = presInfo.gastoDiarioProy;
    const utilProy = factProy - gastoProy;

    const hrsReal = Number(d.hrsReal) || 0;
    const factReal = hrsReal * tarifa;
    const gastoReal =
      (Number(d.r1) || 0) + (Number(d.r2) || 0) + (Number(d.r3) || 0) +
      (Number(d.r4) || 0) + (Number(d.r5) || 0) + (Number(d.r6) || 0) +
      (Number(d.r7) || 0) + (Number(d.r8) || 0) + (Number(d.r9) || 0);
    const utilReal = factReal - gastoReal;

    factProyAcum += factProy;
    gastoProyAcum += gastoProy;
    utilProyAcum += utilProy;
    factRealAcum += factReal;
    gastoRealAcum += gastoReal;
    utilRealAcum += utilReal;

    const topeRealAcum = factRealAcum * topePct;
    const margenTopeAcum = topeRealAcum - gastoRealAcum;

    return {
      ...d,
      hrsEqProy,
      factProy, gastoProy, utilProy,
      factReal, gastoReal, utilReal,
      factProyAcum, gastoProyAcum, utilProyAcum,
      factRealAcum, gastoRealAcum, utilRealAcum,
      topeRealAcum, margenTopeAcum,
      hrsEqProyTotal
    };
  });
}

// Renderizado General
function renderAll() {
  const presInfo = calcularPresupuesto();
  const serie = calcularSerieDiaria();
  const p = state.parametros;

  document.getElementById("pillTarifa").textContent = `Tarifa: $${Number(p.tarifaHora).toFixed(2)}/hr`;
  document.getElementById("pillCorte").textContent = `Corte: ${p.fechaCorte}`;
  document.getElementById("pillSync").textContent = state.sheetsUrl ? "Conectado a Google Sheets" : "Modo Local (Listo para Sheets)";

  renderResumen(serie, presInfo);
  renderRegistro(serie);
  renderAcumulado(serie);
  renderPresupuesto(presInfo);
  renderParametros(serie, presInfo);
  renderSheetsTab();
}

function renderResumen(serie, presInfo) {
  const p = state.parametros;
  const selCorte = document.getElementById("selectFechaCorte");
  selCorte.innerHTML = serie.map((r) => `<option value="${r.fecha}" ${r.fecha === p.fechaCorte ? "selected" : ""}>${r.fecha}</option>`).join("");

  const idxCorte = Math.max(0, serie.findIndex((r) => r.fecha === p.fechaCorte));
  const diasTranscurridos = idxCorte + 1;
  const diasTotales = Number(p.diasPeriodo) || serie.length || 1;
  document.getElementById("lblDiasCorte").textContent = `${diasTranscurridos} de ${diasTotales} días`;

  const corteRow = serie[idxCorte] || {
    factProyAcum: 0, gastoProyAcum: 0, utilProyAcum: 0,
    factRealAcum: 0, gastoRealAcum: 0, utilRealAcum: 0,
    topeRealAcum: 0, margenTopeAcum: 0
  };

  const cierreRow = serie[serie.length - 1] || corteRow;
  const topePct = (Number(p.topeGastoPct) || 50) / 100;
  const compPct = (Number(p.distCompromiso) || 25) / 100;
  const utilMetaPct = (Number(p.distUtilidad) || 25) / 100;

  // KPIs al corte
  document.getElementById("resFactReal").textContent = fmtUSD(corteRow.factRealAcum);
  document.getElementById("resFactProy").textContent = `Proyectado al corte: ${fmtUSD(corteRow.factProyAcum)}`;
  document.getElementById("resGastoReal").textContent = fmtUSD(corteRow.gastoRealAcum);
  document.getElementById("resGastoProy").textContent = `Proyectado al corte: ${fmtUSD(corteRow.gastoProyAcum)}`;
  const elUtilReal = document.getElementById("resUtilReal");
  elUtilReal.textContent = fmtUSD(corteRow.utilRealAcum);
  elUtilReal.className = corteRow.utilRealAcum >= 0 ? "pos" : "neg";
  document.getElementById("resUtilProy").textContent = `Proyectado al corte: ${fmtUSD(corteRow.utilProyAcum)}`;
  const elMargen = document.getElementById("resMargenTope");
  elMargen.textContent = fmtUSD(corteRow.margenTopeAcum);
  elMargen.className = corteRow.margenTopeAcum >= 0 ? "pos" : "neg";
  document.getElementById("resTopeMonto").textContent = `Tope facturación real (50%): ${fmtUSD(corteRow.topeRealAcum)}`;

  // Sección 2: Cierre del período
  const topeCierre = cierreRow.factProyAcum * topePct;
  const margenCierre = topeCierre - cierreRow.gastoProyAcum;
  document.getElementById("tbodyCierre").innerHTML = `
    <tr><td>Facturación proyectada del período</td><td class="num">${fmtUSD(cierreRow.factProyAcum)}</td><td class="num">${fmtUSD(cierreRow.factRealAcum)}</td></tr>
    <tr><td>Gasto proyectado del período</td><td class="num">${fmtUSD(cierreRow.gastoProyAcum)}</td><td class="num">${fmtUSD(cierreRow.gastoRealAcum)}</td></tr>
    <tr><td>Utilidad proyectada del período</td><td class="num pos">${fmtUSD(cierreRow.utilProyAcum)}</td><td class="num ${cierreRow.utilRealAcum >= 0 ? "pos" : "neg"}">${fmtUSD(cierreRow.utilRealAcum)}</td></tr>
    <tr><td>Tope de gasto del período (50%)</td><td class="num">${fmtUSD(topeCierre)}</td><td class="num">${fmtUSD(corteRow.topeRealAcum)}</td></tr>
    <tr><td>Margen frente al tope</td><td class="num ${margenCierre >= 0 ? "pos" : "neg"}">${fmtUSD(margenCierre)}</td><td class="num ${corteRow.margenTopeAcum >= 0 ? "pos" : "neg"}">${fmtUSD(corteRow.margenTopeAcum)}</td></tr>
    <tr><td>Gasto como % de la facturación</td><td class="num">${fmtPct(cierreRow.factProyAcum ? cierreRow.gastoProyAcum / cierreRow.factProyAcum : 0)}</td><td class="num">${fmtPct(corteRow.factRealAcum ? corteRow.gastoRealAcum / corteRow.factRealAcum : 0)}</td></tr>
    <tr><td>Gasto como % del tope</td><td class="num">${fmtPct(topeCierre ? cierreRow.gastoProyAcum / topeCierre : 0)}</td><td class="num">${fmtPct(corteRow.topeRealAcum ? corteRow.gastoRealAcum / corteRow.topeRealAcum : 0)}</td></tr>
  `;

  // Sección 3: Gasto por rubro al corte
  const realesRubro = [0, 0, 0, 0, 0, 0, 0, 0, 0];
  serie.slice(0, idxCorte + 1).forEach((d) => {
    realesRubro[0] += Number(d.r1) || 0;
    realesRubro[1] += Number(d.r2) || 0;
    realesRubro[2] += Number(d.r3) || 0;
    realesRubro[3] += Number(d.r4) || 0;
    realesRubro[4] += Number(d.r5) || 0;
    realesRubro[5] += Number(d.r6) || 0;
    realesRubro[6] += Number(d.r7) || 0;
    realesRubro[7] += Number(d.r8) || 0;
    realesRubro[8] += Number(d.r9) || 0;
  });

  const rubrosData = presInfo.rubrosMeta.map((rm, idx) => {
    const proyCorte = (rm.pres / diasTotales) * diasTranscurridos;
    const realAcum = realesRubro[idx];
    const dif = proyCorte - realAcum;
    const pctEjec = rm.pres > 0 ? realAcum / rm.pres : 0;
    return { ...rm, proyCorte, realAcum, dif, pctEjec };
  });

  document.getElementById("tbodyRubrosResumen").innerHTML = rubrosData.map((r) => `
    <tr>
      <td>${r.num}</td>
      <td>${r.nombre}</td>
      <td class="num">${fmtUSD(r.pres)}</td>
      <td class="num">${fmtUSD(r.proyCorte)}</td>
      <td class="num">${fmtUSD(r.realAcum)}</td>
      <td class="num ${r.dif >= 0 ? "pos" : "neg"}">${fmtUSD(r.dif)}</td>
      <td class="num">${fmtPct(r.pctEjec)}</td>
    </tr>
  `).join("") + `
    <tr class="tot-row">
      <td colspan="2">Total General</td>
      <td class="num">${fmtUSD(presInfo.totalPresupuesto)}</td>
      <td class="num">${fmtUSD(corteRow.gastoProyAcum)}</td>
      <td class="num">${fmtUSD(corteRow.gastoRealAcum)}</td>
      <td class="num ${(corteRow.gastoProyAcum - corteRow.gastoRealAcum) >= 0 ? "pos" : "neg"}">${fmtUSD(corteRow.gastoProyAcum - corteRow.gastoRealAcum)}</td>
      <td class="num">${fmtPct(presInfo.totalPresupuesto ? corteRow.gastoRealAcum / presInfo.totalPresupuesto : 0)}</td>
    </tr>
  `;

  // Sección 4: Distribución 50% / 25% / 25%
  const calcDist = (fact, gasto) => {
    const tope = fact * topePct;
    const comp = fact * compPct;
    const uMeta = fact * utilMetaPct;
    const uDisp = fact - gasto - comp;
    const difMeta = uDisp - uMeta;
    return { fact, tope, comp, uMeta, gasto, uDisp, difMeta };
  };
  const dCierre = calcDist(cierreRow.factProyAcum, cierreRow.gastoProyAcum);
  const dCorteProy = calcDist(corteRow.factProyAcum, corteRow.gastoProyAcum);
  const dCorteReal = calcDist(corteRow.factRealAcum, corteRow.gastoRealAcum);

  document.getElementById("tbodyDistribucion").innerHTML = `
    <tr><td>Facturación</td><td class="num">${fmtUSD(dCierre.fact)}</td><td class="num">${fmtUSD(dCorteProy.fact)}</td><td class="num">${fmtUSD(dCorteReal.fact)}</td></tr>
    <tr><td>Tope de gasto (${p.topeGastoPct}%)</td><td class="num">${fmtUSD(dCierre.tope)}</td><td class="num">${fmtUSD(dCorteProy.tope)}</td><td class="num">${fmtUSD(dCorteReal.tope)}</td></tr>
    <tr><td>Compromiso no negociable (${p.distCompromiso}%)</td><td class="num">${fmtUSD(dCierre.comp)}</td><td class="num">${fmtUSD(dCorteProy.comp)}</td><td class="num">${fmtUSD(dCorteReal.comp)}</td></tr>
    <tr><td>Utilidad meta (${p.distUtilidad}%)</td><td class="num">${fmtUSD(dCierre.uMeta)}</td><td class="num">${fmtUSD(dCorteProy.uMeta)}</td><td class="num">${fmtUSD(dCorteReal.uMeta)}</td></tr>
    <tr><td>Gasto</td><td class="num">${fmtUSD(dCierre.gasto)}</td><td class="num">${fmtUSD(dCorteProy.gasto)}</td><td class="num">${fmtUSD(dCorteReal.gasto)}</td></tr>
    <tr><td>Utilidad disponible (Fact - Gasto - Comp)</td><td class="num ${dCierre.uDisp >= 0 ? "pos" : "neg"}">${fmtUSD(dCierre.uDisp)}</td><td class="num ${dCorteProy.uDisp >= 0 ? "pos" : "neg"}">${fmtUSD(dCorteProy.uDisp)}</td><td class="num ${dCorteReal.uDisp >= 0 ? "pos" : "neg"}">${fmtUSD(dCorteReal.uDisp)}</td></tr>
    <tr><td>Diferencia frente a utilidad meta</td><td class="num ${dCierre.difMeta >= 0 ? "pos" : "neg"}">${fmtUSD(dCierre.difMeta)}</td><td class="num ${dCorteProy.difMeta >= 0 ? "pos" : "neg"}">${fmtUSD(dCorteProy.difMeta)}</td><td class="num ${dCorteReal.difMeta >= 0 ? "pos" : "neg"}">${fmtUSD(dCorteReal.difMeta)}</td></tr>
  `;

  renderCharts(serie, rubrosData, dCorteProy, dCorteReal);
}

function renderCharts(serie, rubrosData, dCorteProy, dCorteReal) {
  if (typeof Chart === "undefined") return;

  const labels = serie.map((d) => d.fecha);
  const ctx1 = document.getElementById("chartAcumulado").getContext("2d");
  if (charts.acum) charts.acum.destroy();
  charts.acum = new Chart(ctx1, {
    type: "line",
    data: {
      labels,
      datasets: [
        { label: "Facturación proyectada acum.", data: serie.map((d) => d.factProyAcum), borderColor: "#eab308", backgroundColor: "#eab308", tension: 0.2 },
        { label: "Gasto proyectado acum.", data: serie.map((d) => d.gastoProyAcum), borderColor: "#dc2626", backgroundColor: "#dc2626", tension: 0.2 },
        { label: "Facturación real acum.", data: serie.map((d) => d.factRealAcum), borderColor: "#16a34a", backgroundColor: "#16a34a", tension: 0.2 },
        { label: "Gasto real acum.", data: serie.map((d) => d.gastoRealAcum), borderColor: "#7c3aed", backgroundColor: "#7c3aed", tension: 0.2 },
        { label: "Tope de gasto acum. (50% real)", data: serie.map((d) => d.topeRealAcum), borderColor: "#0284c7", borderDash: [5, 5], tension: 0.2 }
      ]
    },
    options: { responsive: true, maintainAspectRatio: false, interaction: { mode: "index", intersect: false } }
  });

  const ctx2 = document.getElementById("chartRubros").getContext("2d");
  if (charts.rubros) charts.rubros.destroy();
  charts.rubros = new Chart(ctx2, {
    type: "bar",
    data: {
      labels: rubrosData.map((r) => `${r.num}. ${r.nombre.slice(0, 22)}`),
      datasets: [
        { label: "Proyectado al corte", data: rubrosData.map((r) => r.proyCorte), backgroundColor: "#93c5fd" },
        { label: "Real acumulado", data: rubrosData.map((r) => r.realAcum), backgroundColor: "#0f3659" }
      ]
    },
    options: { responsive: true, maintainAspectRatio: false, indexAxis: "y" }
  });

  const ctx3 = document.getElementById("chartDistribucion").getContext("2d");
  if (charts.dist) charts.dist.destroy();
  charts.dist = new Chart(ctx3, {
    type: "bar",
    data: {
      labels: ["Facturación", "Tope 50%", "Compromiso 25%", "Utilidad Meta 25%", "Gasto", "Utilidad Disp."],
      datasets: [
        { label: "Proyectado al corte", data: [dCorteProy.fact, dCorteProy.tope, dCorteProy.comp, dCorteProy.uMeta, dCorteProy.gasto, dCorteProy.uDisp], backgroundColor: "#86efac" },
        { label: "Real acumulado", data: [dCorteReal.fact, dCorteReal.tope, dCorteReal.comp, dCorteReal.uMeta, dCorteReal.gasto, dCorteReal.uDisp], backgroundColor: "#1d4ed8" }
      ]
    },
    options: { responsive: true, maintainAspectRatio: false }
  });
}

function renderRegistro(serie) {
  const tbody = document.getElementById("tbodyRegistro");
  tbody.innerHTML = serie.map((d, idx) => `
    <tr>
      <td>${idx + 1}</td>
      <td><strong>${d.fecha}</strong></td>
      <td class="num">${d.eqProy}</td>
      <td class="num">${fmtNum(d.hrsEqProy, 1)}</td>
      <td class="num">${fmtUSD(d.factProy)}</td>
      <td class="num">${fmtUSD(d.gastoProy)}</td>
      <td class="num">${d.eqReal}</td>
      <td class="num">${fmtNum(d.hrsReal, 1)}</td>
      <td class="num">${fmtUSD(d.factReal)}</td>
      <td class="num">${fmtUSD(d.gastoReal)}</td>
      <td class="num ${d.utilReal >= 0 ? "pos" : "neg"}">${fmtUSD(d.utilReal)}</td>
      <td>${d.obs || "-"}</td>
      <td>
        <button type="button" class="btn-secondary btn-sm" onclick="editarDia(${idx})">Editar</button>
        <button type="button" class="btn-danger btn-sm" onclick="eliminarDia(${idx})">Borrar</button>
      </td>
    </tr>
  `).join("");
}

function renderAcumulado(serie) {
  document.getElementById("tbodyAcumulado").innerHTML = serie.map((d) => `
    <tr>
      <td><strong>${d.fecha}</strong></td>
      <td class="num">${fmtUSD(d.factProyAcum)}</td>
      <td class="num">${fmtUSD(d.gastoProyAcum)}</td>
      <td class="num">${fmtUSD(d.utilProyAcum)}</td>
      <td class="num">${fmtUSD(d.factRealAcum)}</td>
      <td class="num">${fmtUSD(d.gastoRealAcum)}</td>
      <td class="num ${d.utilRealAcum >= 0 ? "pos" : "neg"}">${fmtUSD(d.utilRealAcum)}</td>
      <td class="num">${fmtUSD(d.topeRealAcum)}</td>
      <td class="num ${d.margenTopeAcum >= 0 ? "pos" : "neg"}">${fmtUSD(d.margenTopeAcum)}</td>
    </tr>
  `).join("");
}

function renderPresupuesto(presInfo) {
  document.getElementById("presSubtotal").textContent = fmtUSD(presInfo.subtotal);
  document.getElementById("presPctImprev").textContent = Number(state.parametros.imprevistosPct).toFixed(1);
  document.getElementById("presImprevistos").textContent = fmtUSD(presInfo.imprevistos);
  document.getElementById("presTotal").textContent = fmtUSD(presInfo.totalPresupuesto);
  document.getElementById("presDiario").textContent = fmtUSD(presInfo.gastoDiarioProy);

  const secciones = [
    { code: "3.1", title: "3.1 Personal operativo" },
    { code: "3.2", title: "3.2 Personal administrativo y de coordinación" },
    { code: "3.3", title: "3.3 Alojamiento y vivienda" },
    { code: "3.4", title: "3.4 Transporte y logística" },
    { code: "3.5", title: "3.5 Camiones vacuum" },
    { code: "3.6", title: "3.6 Seguridad y equipo de protección (SIAHO)" },
    { code: "3.7", title: "3.7 Gastos varios" }
  ];

  let html = "";
  let rowNum = 1;
  secciones.forEach((sec) => {
    html += `<tr class="sec-row"><td colspan="10">${sec.title}</td></tr>`;
    let subSec = 0;
    state.presupuesto.forEach((item, idx) => {
      if (item.sec !== sec.code) return;
      const tot = (Number(item.cant) || 0) * (Number(item.veces) || 0) * (Number(item.costo) || 0);
      subSec += tot;
      html += `
        <tr>
          <td>${rowNum++}</td>
          <td><input type="text" value="${item.concepto}" onchange="updPresItem(${idx}, 'concepto', this.value)" /></td>
          <td><input type="text" value="${item.tipo}" style="width:90px;" onchange="updPresItem(${idx}, 'tipo', this.value)" /></td>
          <td><input type="text" value="${item.unidad}" style="width:85px;" onchange="updPresItem(${idx}, 'unidad', this.value)" /></td>
          <td class="num"><input type="number" class="input-yellow" style="width:85px; text-align:right;" step="0.01" value="${item.cant}" onchange="updPresItem(${idx}, 'cant', parseFloat(this.value)||0)" /></td>
          <td class="num"><input type="number" class="input-yellow" style="width:80px; text-align:right;" step="0.01" value="${item.veces}" onchange="updPresItem(${idx}, 'veces', parseFloat(this.value)||0)" /></td>
          <td class="num"><input type="number" class="input-yellow" style="width:95px; text-align:right;" step="0.01" value="${item.costo}" onchange="updPresItem(${idx}, 'costo', parseFloat(this.value)||0)" /></td>
          <td class="num"><strong>${fmtUSD(tot)}</strong></td>
          <td><input type="text" value="${item.estado || ""}" style="width:105px;" onchange="updPresItem(${idx}, 'estado', this.value)" /></td>
          <td><button type="button" class="btn-danger btn-sm" onclick="delPresItem(${idx})">✕</button></td>
        </tr>
      `;
    });
    html += `<tr class="sub-row"><td colspan="7">Subtotal: ${sec.title}</td><td class="num">${fmtUSD(subSec)}</td><td colspan="2"></td></tr>`;
  });

  html += `
    <tr class="sub-row"><td colspan="7">Subtotal de gastos (suma de las 7 secciones)</td><td class="num">${fmtUSD(presInfo.subtotal)}</td><td colspan="2"></td></tr>
    <tr class="sub-row"><td colspan="7">Imprevistos (${Number(state.parametros.imprevistosPct).toFixed(1)}% sobre subtotal)</td><td class="num">${fmtUSD(presInfo.imprevistos)}</td><td colspan="2"></td></tr>
    <tr class="tot-row"><td colspan="7">TOTAL PRESUPUESTO DEL PERÍODO</td><td class="num">${fmtUSD(presInfo.totalPresupuesto)}</td><td colspan="2"></td></tr>
  `;

  document.getElementById("tbodyPresupuesto").innerHTML = html;
}

function renderParametros(serie, presInfo) {
  const p = state.parametros;
  document.getElementById("paramTarifa").value = p.tarifaHora;
  document.getElementById("paramEquipos").value = p.equiposServicio;
  document.getElementById("paramHorasDia").value = p.horasPorEquipoDia;
  document.getElementById("paramTopePct").value = p.topeGastoPct;
  document.getElementById("paramImprevPct").value = p.imprevistosPct;
  document.getElementById("paramDiasPeriodo").value = p.diasPeriodo;
  document.getElementById("paramInicio").value = p.inicioPeriodo;
  document.getElementById("paramFin").value = p.finPeriodo;
  document.getElementById("paramImpuestosPct").value = p.impuestosPct;
  document.getElementById("distGasto").value = p.distGasto;
  document.getElementById("distCompromiso").value = p.distCompromiso;
  document.getElementById("distUtilidad").value = p.distUtilidad;

  const filasRegistro = serie.length;
  const difFilas = filasRegistro - (Number(p.diasPeriodo) || 0);
  const sumaDist = (Number(p.distGasto) || 0) + (Number(p.distCompromiso) || 0) + (Number(p.distUtilidad) || 0);
  const difDist = 100 - sumaDist;

  document.getElementById("tbodyControles").innerHTML = `
    <tr>
      <td>Filas de fecha en registro diario</td>
      <td class="num">${filasRegistro}</td>
      <td><span class="badge-ok">OK</span></td>
    </tr>
    <tr>
      <td>Control: diferencia filas vs días período (debe dar 0)</td>
      <td class="num">${difFilas}</td>
      <td><span class="${difFilas === 0 ? "badge-ok" : "badge-err"}">${difFilas === 0 ? "0 - OK" : "REVISAR"}</span></td>
    </tr>
    <tr>
      <td>Control: 100% - suma distribución (debe dar 0)</td>
      <td class="num">${difDist.toFixed(1)}%</td>
      <td><span class="${Math.abs(difDist) < 0.001 ? "badge-ok" : "badge-err"}">${Math.abs(difDist) < 0.001 ? "0 - OK" : "REVISAR"}</span></td>
    </tr>
    <tr>
      <td>Total presupuesto calculado</td>
      <td class="num">${fmtUSD(presInfo.totalPresupuesto)}</td>
      <td><span class="badge-ok">ACTIVO</span></td>
    </tr>
  `;
}

function renderSheetsTab() {
  document.getElementById("sheetsUrlInput").value = state.sheetsUrl || "";
  document.getElementById("appsScriptCode").textContent = `const ss = SpreadsheetApp.getActiveSpreadsheet();

function doGet(e) {
  const payload = {
    parametros: readSheetObj("Parametros"),
    presupuesto: readSheetRows("Presupuesto"),
    registroDiario: readSheetRows("Registro_Diario")
  };
  return ContentService.createTextOutput(JSON.stringify({ status: "ok", data: payload }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const body = JSON.parse(e.postData.contents);
  if (body.action === "syncAll") {
    writeSheetRows("Registro_Diario", body.data.registroDiario);
    writeSheetRows("Presupuesto", body.data.presupuesto);
    writeSheetKeyVal("Parametros", body.data.parametros);
    return ContentService.createTextOutput(JSON.stringify({ status: "ok", message: "Sincronizado" }))
      .setMimeType(ContentService.MimeType.JSON);
  }
  return ContentService.createTextOutput(JSON.stringify({ status: "error", message: "Acción no válida" }))
    .setMimeType(ContentService.MimeType.JSON);
}

function readSheetRows(name) {
  const sh = ss.getSheetByName(name);
  if (!sh) return [];
  const values = sh.getDataRange().getValues();
  if (values.length < 2) return [];
  const headers = values.shift();
  return values.map(r => {
    const obj = {};
    headers.forEach((h, i) => obj[h] = r[i]);
    return obj;
  });
}

function writeSheetRows(name, rows) {
  let sh = ss.getSheetByName(name);
  if (!sh) sh = ss.insertSheet(name);
  sh.clearContents();
  if (!rows || !rows.length) return;
  const headers = Object.keys(rows[0]);
  sh.appendRow(headers);
  const matrix = rows.map(r => headers.map(h => r[h] ?? ""));
  sh.getRange(2, 1, matrix.length, headers.length).setValues(matrix);
}

function readSheetObj(name) {
  const rows = readSheetRows(name);
  const out = {};
  rows.forEach(r => { if (r.Clave) out[r.Clave] = r.Valor; });
  return out;
}

function writeSheetKeyVal(name, obj) {
  const rows = Object.keys(obj || {}).map(k => ({ Clave: k, Valor: obj[k] }));
  writeSheetRows(name, rows);
}`;
}

// =========================================================================
// EVENTOS E INTERACTIVIDAD
// =========================================================================
document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById("tab-" + btn.dataset.tab).classList.add("active");
    renderAll();
  });
});

document.getElementById("selectFechaCorte").addEventListener("change", (e) => {
  state.parametros.fechaCorte = e.target.value;
  saveState();
  renderAll();
});

// Conversor BCV
document.getElementById("btnAplicarBcv").addEventListener("click", () => {
  const bs = parseFloat(document.getElementById("bcvMontoBs").value) || 0;
  const tasa = parseFloat(document.getElementById("bcvTasa").value) || 0;
  if (bs <= 0 || tasa <= 0) {
    alert("Ingresa un monto en Bs. y una tasa BCV mayor que 0.");
    return;
  }
  const usd = bs / tasa;
  const targetKey = document.getElementById("bcvRubroDestino").value;
  const inputId = "reg" + targetKey.charAt(0).toUpperCase() + targetKey.slice(1);
  const inputEl = document.getElementById(inputId);
  inputEl.value = ((parseFloat(inputEl.value) || 0) + usd).toFixed(2);

  const obsEl = document.getElementById("regObs");
  const nota = `[BCV ${tasa}: Bs.${bs.toFixed(2)} = $${usd.toFixed(2)}]`;
  obsEl.value = obsEl.value ? `${obsEl.value} ${nota}` : nota;
  document.getElementById("bcvMontoBs").value = "";
});

// CRUD Registro Diario
document.getElementById("formRegistro").addEventListener("submit", (e) => {
  e.preventDefault();
  const idx = parseInt(document.getElementById("regIndex").value, 10);
  const item = {
    fecha: isoToDmy(document.getElementById("regFecha").value),
    eqProy: parseFloat(document.getElementById("regEqProy").value) || 0,
    hrsEqProy: parseFloat(document.getElementById("regHrsEqProy").value) || 0,
    eqReal: parseFloat(document.getElementById("regEqReal").value) || 0,
    hrsReal: parseFloat(document.getElementById("regHrsReal").value) || 0,
    r1: parseFloat(document.getElementById("regR1").value) || 0,
    r2: parseFloat(document.getElementById("regR2").value) || 0,
    r3: parseFloat(document.getElementById("regR3").value) || 0,
    r4: parseFloat(document.getElementById("regR4").value) || 0,
    r5: parseFloat(document.getElementById("regR5").value) || 0,
    r6: parseFloat(document.getElementById("regR6").value) || 0,
    r7: parseFloat(document.getElementById("regR7").value) || 0,
    r8: parseFloat(document.getElementById("regR8").value) || 0,
    r9: parseFloat(document.getElementById("regR9").value) || 0,
    obs: document.getElementById("regObs").value.trim()
  };

  if (idx >= 0 && state.registroDiario[idx]) {
    state.registroDiario[idx] = item;
    document.getElementById("regStatus").textContent = `Registro del ${item.fecha} actualizado.`;
  } else {
    state.registroDiario.push(item);
    state.parametros.diasPeriodo = state.registroDiario.length;
    document.getElementById("regStatus").textContent = `Nuevo registro (${item.fecha}) agregado.`;
  }
  saveState();
  resetRegForm();
  renderAll();
});

window.editarDia = function (idx) {
  const d = state.registroDiario[idx];
  if (!d) return;
  document.getElementById("regIndex").value = idx;
  document.getElementById("regFecha").value = dmyToIso(d.fecha);
  document.getElementById("regEqProy").value = d.eqProy;
  document.getElementById("regHrsEqProy").value = d.hrsEqProy;
  document.getElementById("regEqReal").value = d.eqReal;
  document.getElementById("regHrsReal").value = d.hrsReal;
  document.getElementById("regR1").value = d.r1;
  document.getElementById("regR2").value = d.r2;
  document.getElementById("regR3").value = d.r3;
  document.getElementById("regR4").value = d.r4;
  document.getElementById("regR5").value = d.r5;
  document.getElementById("regR6").value = d.r6;
  document.getElementById("regR7").value = d.r7;
  document.getElementById("regR8").value = d.r8;
  document.getElementById("regR9").value = d.r9;
  document.getElementById("regObs").value = d.obs || "";
  document.getElementById("formRegTitle").textContent = `Editando Día #${idx + 1} (${d.fecha})`;
  document.getElementById("btnCancelarReg").classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
};

window.eliminarDia = function (idx) {
  if (!confirm("¿Eliminar este día del Registro Diario?")) return;
  state.registroDiario.splice(idx, 1);
  state.parametros.diasPeriodo = state.registroDiario.length;
  saveState();
  renderAll();
};

function resetRegForm() {
  document.getElementById("formRegistro").reset();
  document.getElementById("regIndex").value = "-1";
  document.getElementById("regEqProy").value = state.parametros.equiposServicio;
  document.getElementById("regHrsEqProy").value = state.parametros.horasPorEquipoDia;
  document.getElementById("formRegTitle").textContent = "Agregar / Modificar Registro Diario";
  document.getElementById("btnCancelarReg").classList.add("hidden");
}

document.getElementById("btnCancelarReg").addEventListener("click", resetRegForm);
document.getElementById("btnLimpiarReg").addEventListener("click", resetRegForm);
document.getElementById("btnNuevoDia").addEventListener("click", () => {
  resetRegForm();
  document.getElementById("regFecha").focus();
});

// CRUD Presupuesto
document.getElementById("formPresupuesto").addEventListener("submit", (e) => {
  e.preventDefault();
  state.presupuesto.push({
    id: Date.now(),
    sec: document.getElementById("presSeccion").value,
    concepto: document.getElementById("presConcepto").value.trim(),
    tipo: document.getElementById("presTipo").value.trim(),
    unidad: document.getElementById("presUnidad").value.trim(),
    cant: parseFloat(document.getElementById("presCantidad").value) || 0,
    veces: parseFloat(document.getElementById("presVeces").value) || 0,
    costo: parseFloat(document.getElementById("presCosto").value) || 0,
    estado: document.getElementById("presEstado").value.trim()
  });
  saveState();
  e.target.reset();
  renderAll();
});

window.updPresItem = function (idx, field, val) {
  if (!state.presupuesto[idx]) return;
  state.presupuesto[idx][field] = val;
  saveState();
  renderAll();
};

window.delPresItem = function (idx) {
  if (!confirm("¿Eliminar este renglón del presupuesto?")) return;
  state.presupuesto.splice(idx, 1);
  saveState();
  renderAll();
};

document.getElementById("btnRestaurarPresupuesto").addEventListener("click", () => {
  if (!confirm("¿Restaurar el presupuesto original del PDF?")) return;
  state.presupuesto = structuredClone(INITIAL_STATE.presupuesto);
  saveState();
  renderAll();
});

// Parámetros
const paramBindings = [
  ["paramTarifa", "tarifaHora", "num"],
  ["paramEquipos", "equiposServicio", "num"],
  ["paramHorasDia", "horasPorEquipoDia", "num"],
  ["paramTopePct", "topeGastoPct", "num"],
  ["paramImprevPct", "imprevistosPct", "num"],
  ["paramDiasPeriodo", "diasPeriodo", "num"],
  ["paramInicio", "inicioPeriodo", "str"],
  ["paramFin", "finPeriodo", "str"],
  ["paramImpuestosPct", "impuestosPct", "num"],
  ["distGasto", "distGasto", "num"],
  ["distCompromiso", "distCompromiso", "num"],
  ["distUtilidad", "distUtilidad", "num"]
];

paramBindings.forEach(([elId, key, type]) => {
  document.getElementById(elId).addEventListener("change", (e) => {
    state.parametros[key] = type === "num" ? (parseFloat(e.target.value) || 0) : e.target.value;
    saveState();
    renderAll();
  });
});

// Google Sheets API
document.getElementById("btnGuardarUrl").addEventListener("click", () => {
  state.sheetsUrl = document.getElementById("sheetsUrlInput").value.trim();
  saveState();
  document.getElementById("sheetsStatus").textContent = "URL guardada.";
  renderAll();
});

document.getElementById("btnSubirSheets").addEventListener("click", async () => {
  const url = document.getElementById("sheetsUrlInput").value.trim();
  if (!url) return alert("Ingresa primero la URL de Google Apps Script.");
  state.sheetsUrl = url;
  saveState();
  const st = document.getElementById("sheetsStatus");
  st.textContent = "Subiendo datos a Google Sheets...";
  try {
    const res = await fetch(url, {
      method: "POST",
      body: JSON.stringify({ action: "syncAll", data: state })
    });
    const json = await res.json();
    st.textContent = json.status === "ok" ? "Sincronización completada." : "Error: " + json.message;
  } catch (err) {
    st.textContent = "Error de conexión al subir a Sheets.";
  }
});

document.getElementById("btnBajarSheets").addEventListener("click", async () => {
  const url = document.getElementById("sheetsUrlInput").value.trim();
  if (!url) return alert("Ingresa primero la URL de Google Apps Script.");
  state.sheetsUrl = url;
  saveState();
  const st = document.getElementById("sheetsStatus");
  st.textContent = "Descargando datos desde Google Sheets...";
  try {
    const res = await fetch(url);
    const json = await res.json();
    if (json.status === "ok" && json.data) {
      if (json.data.parametros) state.parametros = { ...state.parametros, ...json.data.parametros };
      if (Array.isArray(json.data.presupuesto) && json.data.presupuesto.length) state.presupuesto = json.data.presupuesto;
      if (Array.isArray(json.data.registroDiario) && json.data.registroDiario.length) state.registroDiario = json.data.registroDiario;
      saveState();
      renderAll();
      st.textContent = "Datos importados desde Google Sheets.";
    } else {
      st.textContent = "Respuesta inesperada de Sheets.";
    }
  } catch (err) {
    st.textContent = "Error al descargar desde Google Sheets.";
  }
});

// Arranque inicial
renderAll();
