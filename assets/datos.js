/* ─────────────────────────────────────────────────────────────
   LO ÚNICO QUE NECESITAS EDITAR
   Lo que dejes en "" aparece como "por confirmar" en la página.
   ───────────────────────────────────────────────────────────── */
const NEGOCIO = {
  nombre: "Mapa Gastro Tour",
  whatsapp: "",          // con lada de país, solo números. Ej: "5215512345678"
  maxPersonas: 12,
};

/* tipo: comida | templo | cultura | plaza | utopia | deporte */
const TOURS = [
  {
    id: "culhuacan", nombre: "Culhuacán", color: "#D6006E", tinta: "#FFFFFF",
    gancho: "Templos, un ex convento y chamorros para cerrar.",
    inicio: "Metro Lomas Estrella, Línea 12",
    precio: "", duracion: "", incluye: "",
    rotulo: [19.3315, -99.1040],
    paradas: [
      { nombre: "Parroquia de la Purísima Concepción", tipo: "templo", pos: [19.32318, -99.09899] },
      { nombre: "Deportivo Reforma Agraria", tipo: "deporte", pos: [19.32913, -99.10272] },
      { nombre: "Parroquia de San Andrés Apóstol", tipo: "templo", pos: [19.32907, -99.10469] },
      { nombre: "Kiosco del pueblo de Culhuacán", tipo: "plaza", pos: [19.33917, -99.10862] },
      { nombre: "Parroquia de San Juan Evangelista", tipo: "templo", pos: [19.33953, -99.10739] },
      { nombre: "Ex convento de San Juan Evangelista", tipo: "cultura", pos: [19.34017, -99.10761] },
      { nombre: "Chamorros del Dorado", tipo: "comida", pos: [19.34189, -99.10807] },
    ],
  },
  {
    id: "meyehualco", nombre: "Meyehualco", color: "#FFC20E", tinta: "#1A1446",
    gancho: "Tortas a medio camino y caldo de gallina al final.",
    inicio: "Metro Constitución de 1917, Línea 8",
    precio: "", duracion: "", incluye: "",
    rotulo: [19.3375, -99.0490],
    paradas: [
      { nombre: "Museo Yancuic", tipo: "cultura", pos: [19.34674, -99.06566] },
      { nombre: "Parroquia Santa María de San Juan", tipo: "templo", pos: [19.34039, -99.0554] },
      { nombre: "Utopía Meyehualco", tipo: "utopia", pos: [19.34614, -99.04932] },
      { nombre: "Tortas Perronas", tipo: "comida", pos: [19.34292, -99.04381] },
      { nombre: "Parroquia Señor de la Santa Cruz Meyehualco", tipo: "templo", pos: [19.34022, -99.03949] },
      { nombre: "Iztapalab Maker Space", tipo: "cultura", pos: [19.34589, -99.03842] },
      { nombre: "Caldos de Gallina La 39", tipo: "comida", pos: [19.34337, -99.04041] },
    ],
  },
  {
    id: "aztahuacan", nombre: "Aztahuacan", color: "#1F3FBF", tinta: "#FFFFFF",
    gancho: "Dos Utopías, un pueblo y mesa oaxaqueña.",
    inicio: "Trolebús Elevado, estación Papolotl",
    precio: "", duracion: "", incluye: "",
    rotulo: [19.3560, -99.0240],
    paradas: [
      { nombre: "Utopía", tipo: "utopia", pos: [19.3422, -99.03233] },
      { nombre: "Utopía Atzintli Hídrica", tipo: "utopia", pos: [19.34513, -99.01915] },
      { nombre: "Plaza Ermita Iztapalapa", tipo: "plaza", pos: [19.34785, -99.01805] },
      { nombre: "Parroquia Santa María de la Asunción Aztahuacan", tipo: "templo", pos: [19.3531, -99.02428] },
      { nombre: "El Rincón Oaxaqueño de Aztahuacan", tipo: "comida", pos: [19.35084, -99.03093] },
    ],
  },
  {
    id: "tezonco", nombre: "Tezonco", color: "#007A53", tinta: "#FFFFFF",
    gancho: "La plaza, la parroquia y el escenario de Semana Santa.",
    inicio: "Metro Tezonco, Línea 12",
    precio: "", duracion: "", incluye: "",
    rotulo: [19.3112, -99.0675],
    paradas: [
      { nombre: "Monumento víctimas 1985", tipo: "cultura", pos: [19.3123, -99.06217] },
      { nombre: "Parroquia San Lorenzo Diácono", tipo: "templo", pos: [19.31035, -99.06809] },
      { nombre: "Escenario Semana Santa", tipo: "cultura", pos: [19.31032, -99.06838] },
      { nombre: "Plaza Juárez San Lorenzo Tezonco", tipo: "plaza", pos: [19.31029, -99.0684] },
      { nombre: "Utopía Tezontle", tipo: "utopia", pos: [19.31046, -99.07363] },
    ],
  },
];

/* Transporte: puntos del mapa original */
const LINEAS = [
  { nombre: "Línea 2", color: "#0067B1", estaciones: [
    ["Bellas Artes", 19.43638, -99.14165],
    ["Allende", 19.43573, -99.13679],
    ["Zócalo/Tenochtitlán", 19.43262, -99.13233],
    ["Pino Suárez", 19.42593, -99.13267],
    ["San Antonio Abad", 19.41577, -99.13462],
    ["Chabacano", 19.40921, -99.13564],
  ] },
  { nombre: "Línea 8", color: "#00934A", estaciones: [
    ["Chabacano", 19.40921, -99.13564],
    ["La Viga", 19.40668, -99.12628],
    ["Santa Anita", 19.4043, -99.12068],
    ["Coyuya", 19.39827, -99.11348],
    ["Iztacalco", 19.38866, -99.11212],
    ["Apatlaco", 19.37923, -99.10934],
    ["Aculco", 19.37301, -99.10779],
    ["Escuadrón 201", 19.36469, -99.10925],
    ["Atlalilco", 19.35635, -99.10109],
    ["Iztapalapa", 19.3577, -99.09336],
    ["Cerro de la Estrella", 19.35604, -99.08568],
    ["UAM-I", 19.35111, -99.07496],
    ["Constitución de 1917", 19.346, -99.06433],
  ] },
  { nombre: "Línea 12", color: "#A8955A", estaciones: [
    ["Mexicaltzingo", 19.35773, -99.12317],
    ["Culhuacán", 19.33691, -99.10896],
    ["San Andrés Tomatlán", 19.32815, -99.10447],
    ["Lomas Estrella", 19.32225, -99.09579],
    ["Calle 11", 19.32052, -99.08589],
    ["Tezonco", 19.3064, -99.06527],
  ] },
  { nombre: "Trolebús Elevado", color: "#2A2A72", estaciones: [
    ["Trolebús", 19.34586, -99.06433],
    ["Deportivo santa cruz", 19.34341, -99.04104],
    ["Meyehualco", 19.34357, -99.04132],
    ["Papolotl", 19.34463, -99.03359],
    ["Aztahuacan", 19.34511, -99.02617],
    ["Atzintli", 19.34574, -99.02159],
    ["Iztahuatzín", 19.34926, -99.01822],
    ["Tecoloxtitlán", 19.35242, -99.01567],
    ["Acatlitán", 19.35577, -99.00803],
  ] },
  { nombre: "Cablebús Línea 2", color: "#7A3E9D", estaciones: [
    ["Constitución de 1917", 19.34399, -99.06278],
    ["Santa Marta", 19.36049, -98.993],
  ] },
];
