// src/data/tiendas.ts

// 1. Definimos la "forma" que tendrán nuestros datos usando TypeScript
export type Tienda = {
  nombre: string;
  slogan: string;
  imagenPrincipal: string;
  imagenesGaleria: string[];
  especialidad: string;
  direccion: string;
  categoria: string;
  precioDesde: string;
  descripcionEspecialidad: string;
  beneficios: string[];
  // Agregamos las coordenadas para el mapa interactivo
  lat?: number;
  lng?: number;
};

// 2. Creamos y exportamos el diccionario
export const BASE_DE_DATOS_TIENDAS: Record<string, Tienda> = {
  "tecnofix-motores": {
    nombre: "TecnoFix Motores",
    slogan: "Reparación rápida y segura para tu vehículo.",
    imagenPrincipal: "/image/imagen1_tienda_1.png",
    imagenesGaleria: [],
    especialidad: "Reparación integral de autos y motos",
    direccion: "Miraflores, Lima",
    categoria: "Automotriz",
    precioDesde: "S/ 40",
    descripcionEspecialidad:
      "Nuestro equipo cuenta con años de experiencia solucionando fallas mecánicas en todo tipo de vehículos y motocicletas, garantizando tu seguridad en las vías.",
    beneficios: [
      "Diagnóstico preciso multimarca",
      "Repuestos de alta calidad",
      "Servicio rápido y garantizado",
      "Atención personalizada para motos y autos",
    ],
    lat: -12.121342,
    lng: -77.031522,
  },
  "autodiag-expert": {
    nombre: "AutoDiag Expert",
    slogan: "Tecnología de punta para el corazón de tu auto.",
    imagenPrincipal: "/image/imagen1_tienda_2.png",
    imagenesGaleria: [],
    especialidad: "Diagnóstico electrónico y escáner de motor",
    direccion: "San Isidro, Lima",
    categoria: "Automotriz",
    precioDesde: "S/ 60",
    descripcionEspecialidad:
      "Usamos escáneres de última generación para identificar y solucionar cualquier falla electrónica en el sistema de tu vehículo de manera exacta.",
    beneficios: [
      "Escaneo computarizado avanzado",
      "Reprogramación de módulos",
      "Solución a testigos del tablero (Check Engine)",
      "Sistemas de inyección electrónica",
    ],
    lat: -12.0973,
    lng: -77.0267,
  },
  "lubricar-arequipa": {
    nombre: "LubriCar Arequipa",
    slogan: "El mejor cuidado preventivo para que tu motor no se detenga.",
    imagenPrincipal: "/image/imagen1_tienda_3.png",
    imagenesGaleria: [],
    especialidad: "Mantenimiento preventivo y cambio de aceite",
    direccion: "Cayma, Arequipa",
    categoria: "Automotriz",
    precioDesde: "S/ 80",
    descripcionEspecialidad:
      "Cuidamos la vida útil de tu motor con los mejores lubricantes del mercado, asegurando un rendimiento óptimo y previniendo desgastes prematuros.",
    beneficios: [
      "Cambio de aceite 100% sintético y mineral",
      "Reemplazo de filtros originales",
      "Revisión de niveles de fluidos",
      "Lubricación general de chasis",
    ],
    lat: -16.3888,
    lng: -71.5451,
  },
  "aquaauto-detailing": {
    nombre: "AquaAuto Detailing",
    slogan: "Devolvemos el brillo original a tu carrocería.",
    imagenPrincipal: "/image/imagen1_tienda_4.png",
    imagenesGaleria: [],
    especialidad: "Planchado, pintura y tratamiento de pintura",
    direccion: "Wanchaq, Cusco",
    categoria: "Automotriz",
    precioDesde: "S/ 70",
    descripcionEspecialidad:
      "Restauramos la estética de tu auto mediante técnicas profesionales de planchado y pintura al horno, devolviéndole su apariencia de fábrica.",
    beneficios: [
      "Pintura al horno con igualación por computadora",
      "Tratamiento cerámico y pulido",
      "Reparación de abolladuras (sacabollos)",
      "Restauración de faros opacos",
    ],
    lat: -13.5304,
    lng: -71.9602,
  },
  "climacar-total": {
    nombre: "ClimaCar Total",
    slogan: "Temperatura perfecta en cada viaje sin importar el clima.",
    imagenPrincipal: "/image/imagen1_tienda_5.png",
    imagenesGaleria: [],
    especialidad: "Reparación de aire acondicionado automotriz",
    direccion: "Zapopan, Jalisco",
    categoria: "Automotriz",
    precioDesde: "$ 800 MXN",
    descripcionEspecialidad:
      "Garantizamos un habitáculo confortable realizando cargas de gas, mantenimiento de compresores y limpieza de ductos del sistema de aire acondicionado.",
    beneficios: [
      "Carga de gas refrigerante ecológico",
      "Detección de fugas con luz UV",
      "Cambio de filtro de cabina/antipolen",
      "Reparación de compresores",
    ],
    lat: 20.7206,
    lng: -103.3897,
  },
  "autopro-mexico": {
    nombre: "AutoPro Mexico",
    slogan: "Soluciones mecánicas exactas, vayas donde vayas.",
    imagenPrincipal: "/image/imagen1_tienda_6.png",
    imagenesGaleria: [],
    especialidad: "Mecánica general y auxilio mecánico a domicilio",
    direccion: "Coyoacán, Ciudad de México",
    categoria: "Automotriz",
    precioDesde: "$ 500 MXN",
    descripcionEspecialidad:
      "Llevamos la solución mecánica hasta donde te encuentres. Nuestro servicio a domicilio está equipado para resolver emergencias y mantenimientos in situ.",
    beneficios: [
      "Auxilio mecánico 24/7",
      "Baterías y encendido a domicilio",
      "Mecánica rápida en tu hogar u oficina",
      "Técnicos certificados y de confianza",
    ],
    lat: 19.3498,
    lng: -99.1623,
  },
  "audioclinic-express": {
    nombre: "AudioClinic Express",
    slogan: "Máxima seguridad y el mejor sonido sobre ruedas.",
    imagenPrincipal: "/image/imagen1_tienda_7.png",
    imagenesGaleria: [],
    especialidad: "Instalación de alarmas y sonido para autos",
    direccion: "Medellín, Antioquia",
    categoria: "Automotriz",
    precioDesde: "$ 45.000 COP",
    descripcionEspecialidad:
      "Mejoramos tu experiencia de manejo instalando sistemas de infoentretenimiento de alta fidelidad y alarmas de seguridad de última tecnología.",
    beneficios: [
      "Instalación de radios y pantallas Android",
      "Sistemas de sonido premium (amplificadores, subwoofers)",
      "Alarmas con GPS y cortacorriente",
      "Cámaras de retroceso y sensores",
    ],
    lat: 6.2442,
    lng: -75.5812,
  },
  "pitstop-bogota": {
    nombre: "PitStop Bogotá",
    slogan: "Precisión en alineación para un manejo seguro y estable.",
    imagenPrincipal: "/image/imagen1_tienda_8.png",
    imagenesGaleria: [],
    especialidad: "Alineación, balanceo y revisión de frenos",
    direccion: "Chapinero, Bogotá D.C.",
    categoria: "Automotriz",
    precioDesde: "$ 60.000 COP",
    descripcionEspecialidad:
      "Priorizamos tu seguridad en cada frenada y curva. Especialistas en mantener la geometría perfecta de tus llantas y el sistema de frenos al 100%.",
    beneficios: [
      "Alineación computarizada 3D",
      "Balanceo dinámico de precisión",
      "Cambio de pastillas y rectificado de discos",
      "Revisión integral de suspensión",
    ],
    lat: 4.6465,
    lng: -74.0621,
  },
  "transmicare-olivos": {
    nombre: "TransmiCare Olivos",
    slogan: "Especialistas en la potencia y transmisión de tu auto.",
    imagenPrincipal: "/image/imagen1_tienda_9.png",
    imagenesGaleria: [],
    especialidad: "Reparación de cajas automáticas y embragues",
    direccion: "Los Olivos, Lima",
    categoria: "Automotriz",
    precioDesde: "S/ 90",
    descripcionEspecialidad:
      "Nos enfocamos en el sistema de transmisión, asegurando cambios de marcha suaves y reparaciones duraderas para cajas automáticas y mecánicas.",
    beneficios: [
      "Overhaul de cajas automáticas",
      "Cambio de kit de embrague",
      "Mantenimiento preventivo de transmisión",
      "Diagnóstico de ruidos y vibraciones",
    ],
    lat: -11.9965,
    lng: -77.0717,
  },
};
