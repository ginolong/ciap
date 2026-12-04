import { withBase } from '../lib/with-base';

export type Service = {
  title: string;
  summary: string;
  items: readonly string[];
  featured?: boolean;
};

export type Photo = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

export const site = {
  name: 'CIAP',
  legalName: 'Consultora Integral Asociada Patagónica',
  title: 'CIAP — Consultora QHSE en Neuquén',
  description:
    'Consultora Integral Asociada Patagónica. Seguridad, higiene, medio ambiente y calidad para petróleo, gas, minería, industria, salud y organismos públicos en Neuquén, Río Negro y La Pampa.',
} as const;

export const contact = {
  email: 'ciapnqn.consultora@gmail.com',
  phoneDisplay: '+54 9 299 578 2095',
  phoneTel: '+5492995782095',
  whatsapp: 'https://wa.me/5492995782095',
} as const;

export const nav = [
  { href: '#servicios', label: 'Servicios' },
  { href: '#quienes-somos', label: 'Quiénes somos' },
  { href: '#campo', label: 'Campo' },
  { href: '#contacto', label: 'Contacto' },
] as const;

export const hero = {
  title: 'Consultoría QHSE con oficio en la cuenca.',
  lead: 'En CIAP trabajamos seguridad, higiene, medio ambiente y calidad para petróleo, gas, minería, industria, salud y organismos públicos. Acompañamos operaciones en Neuquén, Río Negro y La Pampa.',
  facts: [
    'Neuquén, Río Negro y La Pampa',
    'Instructor IADC RIG PASS',
    'Seguridad e higiene laboral',
  ],
} as const;

export const sectors = [
  'Petróleo y gas',
  'Minería',
  'Salud',
  'Industria y comercio',
  'Obra',
  'Organismos públicos',
] as const;

export const services: readonly Service[] = [
  {
    title: 'Asesoramiento QHSE',
    summary: 'Profesionales matriculados para el cumplimiento diario en planta, obra y oficina.',
    featured: true,
    items: [
      'Servicio integral de seguridad e higiene, Decreto 351/79',
      'Inspecciones en campamentos, obradores y estaciones de servicio',
      'Medio ambiente y auditorías de calidad',
      'Conservador de incendios, Ordenanza 9393 de Neuquén',
    ],
  },
  {
    title: 'Auditorías',
    summary: 'Relevamos campo, instalaciones y documentación contra la norma que corresponde.',
    items: [
      'Equipos de oil & gas y campamentos',
      'Planes de emergencia y entrenamiento',
      'Instalaciones fijas contra incendio',
      'Resolución 404, Ley 13.660 y estaciones de servicio',
    ],
  },
  {
    title: 'Sistemas de gestión',
    summary: 'Acompañamos la implementación y el mantenimiento de un sistema integrado.',
    items: [
      'ISO 9001, ISO 14001 e ISO 45001',
      'Matriz legal de la operación',
      'Mantenimiento de la certificación',
      'Reglas de oro de QHSE',
    ],
  },
  {
    title: 'Incendio y emergencias',
    summary: 'Del cálculo de la red al rol de evacuación, con diseño y con práctica.',
    items: [
      'Redes de agua contra incendio: cálculo, diseño y equipos',
      'Extintores, mangueras, puertas y luces de emergencia',
      'Brigadas, planes de evacuación y roles de incendio',
      'Control de fuegos químicos y petroquímicos',
    ],
  },
  {
    title: 'Capacitación',
    summary: 'Entrenamos en la empresa y en el campo, sobre la tarea real.',
    featured: true,
    items: [
      'RIG PASS',
      'Trabajos en altura, espacios confinados y H2S',
      'Manejo defensivo, flota pesada y vehículos 4x4',
      'Primeros auxilios y RCP',
    ],
  },
  {
    title: 'Campo oil & gas',
    summary: 'Presencia en pozo, planta y campamento, no solo en el escritorio.',
    items: [
      'Control QHSE en abandono de pozos',
      'Inspección de baterías de crudo',
      'Inspección de aeroplantas',
      'Inspección de campamentos',
    ],
  },
];

export const workSteps = [
  {
    title: 'Relevamiento en el lugar',
    text: 'Inspecciones en planta, obra, campamento y oficina, sobre lo que la operación necesita cumplir.',
  },
  {
    title: 'Plan a la medida',
    text: 'El alcance se arma con la planta, la obra o el yacimiento. No hace falta contratar el catálogo entero.',
  },
  {
    title: 'Seguimiento',
    text: 'Acompañamos el cumplimiento diario en seguridad, higiene, medio ambiente y calidad.',
  },
] as const;

export const mission =
  'Brindamos atención personalizada para que cada organización mejore en seguridad, higiene, medio ambiente, calidad y productividad, con el cumplimiento legal de su actividad.';

export const values = [
  'Ética profesional y técnica',
  'Responsabilidad y transparencia',
  'Confidencialidad',
  'Mejora continua',
] as const;

export const lead = {
  name: 'Lic. Rodolfo S. Fattori',
  photo: withBase('/images/rodolfo-fattori.jpg'),
  photoWidth: 300,
  photoHeight: 300,
  role: 'Especialista en seguridad con incendios',
  summary:
    'Treinta años en petróleo y gas. Capacitación en Argentina, Estados Unidos, Canadá y España. Consultor y asesor externo.',
  credentials: [
    'Instructor IADC RIG PASS · Mat. 1063759',
    'Matrícula PA0678CINQN · Ley 2290',
    'Diplomado universitario. Perito judicial.',
  ],
} as const;

export const references = [
  'Hospital Provincial Neuquén',
  'Hospital Zapala',
  'Ministerio Territorial y Ambiente',
  'Man Petrol',
  'Municipalidad de Centenario',
  'Municipalidad de Cinco Saltos',
  'Tribunal de Cuentas de Neuquén',
  'MAM SA',
  'Equipel',
  'Sakura',
  'Mostaza',
] as const;

export const campo: readonly Photo[] = [
  {
    src: withBase('/images/red-incendio.jpg'),
    alt: 'Monitor de incendio rojo lanzando agua y espuma en una planta de almacenamiento.',
    caption: '1990 — Verificación de redes contra incendio de agua y espuma.',
    width: 1538,
    height: 1086,
  },
  {
    src: withBase('/images/espacios-confinados.jpg'),
    alt: 'Dos instructores con equipo autónomo entrenan sobre un simulador móvil de espacios confinados.',
    caption: '2001 — Entrenamiento en simulador de espacios confinados.',
    width: 2128,
    height: 3071,
  },
  {
    src: withBase('/images/incendio-cisterna.jpg'),
    alt: 'Brigadistas con casco amarillo caminan hacia una cisterna en llamas durante una práctica de incendio.',
    caption: '2008 — Práctica de incendio en cisterna, abierta a la comunidad.',
    width: 1796,
    height: 2504,
  },
  {
    src: withBase('/images/tanque-catriel.jpg'),
    alt: 'Una grúa iza el fondo circular de un tanque de producción en un obrador.',
    caption: '2017 — Montaje de tanques de producción. Catriel.',
    width: 665,
    height: 498,
  },
  {
    src: withBase('/images/rescate-agua.jpg'),
    alt: 'Equipo de capacitación junto a un muelle, con una persona en traje de rescate naranja.',
    caption: '2022 — Capacitación en rescate en aguas.',
    width: 1280,
    height: 960,
  },
  {
    src: withBase('/images/anelo-obra.jpg'),
    alt: 'Obra civil en Añelo, con un edificio en construcción y personal en el predio.',
    caption: '2026 — Seguridad en obras civiles. Añelo, Neuquén.',
    width: 738,
    height: 187,
  },
  {
    src: withBase('/images/alimenticia.jpg'),
    alt: 'Sala de proceso de una empresa de alimentos, con personal con cofia y delantal.',
    caption: '2026 — Seguridad e higiene en una empresa de alimentos. Neuquén.',
    width: 712,
    height: 320,
  },
];
