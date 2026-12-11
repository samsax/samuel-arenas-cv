import { cvData } from './cv-data';
import type { ExperienceItem, Project, ProjectGroup } from './types';

export function findExperience(id: string): ExperienceItem {
  const item = cvData.experience.find((experience) => experience.id === id);
  if (!item) throw new Error(`No CV experience with id "${id}"`);
  return item;
}

const fullStackLabs = findExperience('fullstack-labs');
const dataHome = findExperience('datahome');

// Group dates come from the CV so the two pages cannot drift apart.
export const projectGroups: ProjectGroup[] = [
  {
    id: 'procore',
    title: { en: 'Procore (through FullStack Labs)', es: 'Procore (a través de FullStack Labs)' },
    startDate: fullStackLabs.roles.at(-1)!.startDate,
    endDate: fullStackLabs.roles[0].endDate,
  },
  {
    id: 'datahome',
    title: { en: 'DataHome', es: 'DataHome' },
    startDate: dataHome.roles.at(-1)!.startDate,
    endDate: dataHome.roles[0].endDate,
  },
  {
    id: 'university',
    title: { en: 'Universidad de Antioquia (UdeA)', es: 'Universidad de Antioquia (UdeA)' },
    startDate: cvData.education.startDate,
    endDate: cvData.education.endDate,
  },
  {
    id: 'personal',
    title: { en: 'Personal', es: 'Personales' },
  },
];

export const projects: Project[] = [
  // Procore
  {
    slug: 'home-experience-toggle',
    group: 'procore',
    name: { en: 'Legacy portfolio to new home toggle', es: 'Cambio del portafolio heredado al nuevo inicio' },
    summary: {
      en: 'Wrote the plan for and shipped an in-app toggle from the legacy portfolio page to the new home experience, with a settings API with authorization, shared redirects, and bulk-update safeguards. Over 80% of paying customers have since turned both legacy pages off.',
      es: 'Escribí el plan e implementé un control para pasar de la página de portafolio heredada a la nueva experiencia de inicio, con API de configuración y autorización, redireccionamientos compartidos y salvaguardas en actualizaciones masivas. Más del 80 % de los clientes de pago ya desactivaron ambas páginas heredadas.',
    },
    stack: ['Ruby on Rails', 'React', 'TypeScript'],
  },
  {
    slug: 'home-views-service',
    group: 'procore',
    name: { en: 'Home views on the home microservice', es: 'Vistas de inicio en el microservicio de inicio' },
    summary: {
      en: 'Moved home views from static JSON to the home microservice with delta-aware seeding, entitlement filtering, and integration events via a transactional outbox and Debezium CDC to Kafka. Ran production data fixes as gated Kubernetes jobs, one region at a time.',
      es: 'Migré las vistas de inicio de JSON estático al microservicio de inicio con inicialización incremental, filtrado por habilitaciones y eventos de integración mediante un outbox transaccional con CDC de Debezium hacia Kafka. Ejecuté correcciones de datos en producción con jobs de Kubernetes controlados, región por región.',
    },
    stack: ['Node.js', 'NestJS', 'DynamoDB', 'Kafka', 'Debezium', 'Kubernetes'],
  },
  {
    slug: 'portfolio-search',
    group: 'procore',
    name: { en: 'Portfolio filters search', es: 'Búsqueda de los filtros del portafolio' },
    summary: {
      en: 'Built the Elasticsearch search endpoint behind the portfolio filters (custom fields, pagination, permission filters) and fixed a permission bug that hid projects from non-admin users.',
      es: 'Creé el endpoint de búsqueda con Elasticsearch de los filtros del portafolio (campos personalizados, paginación, permisos) y corregí un error que ocultaba proyectos a usuarios no administradores.',
    },
    stack: ['Ruby on Rails', 'Elasticsearch', 'RSpec'],
  },
  {
    slug: 'project-home-ui',
    group: 'procore',
    name: { en: 'Project home UI', es: 'Interfaz de inicio de proyecto' },
    summary: {
      en: 'Built the project information, links, dates, and open-items cards on a Module Federation host and made the new project overview the default behind feature flags. Fixed keyboard and screen-reader issues across these screens, verified with VoiceOver and NVDA.',
      es: 'Desarrollé las tarjetas de información del proyecto, enlaces, fechas y elementos abiertos sobre un host de Module Federation e hice del nuevo resumen de proyecto la vista predeterminada con feature flags. Corregí problemas de teclado y lectores de pantalla, verificados con VoiceOver y NVDA.',
    },
    stack: ['React', 'TypeScript', 'TanStack Query', 'Module Federation', 'LaunchDarkly', 'Jest', 'Cypress'],
  },
  {
    slug: 'guided-setup-checklist',
    group: 'procore',
    name: { en: 'Guided setup checklist', es: 'Guía de configuración' },
    summary: {
      en: 'Built a guided setup checklist on the project home page, enabled for all English-language accounts in February 2025, backed by permission checks and Redis caching.',
      es: 'Desarrollé una guía de configuración en la página de inicio de proyecto, habilitada para todas las cuentas en inglés en febrero de 2025, con validación de permisos y caché en Redis.',
    },
    stack: ['React', 'Ruby on Rails', 'Redis'],
  },
  {
    slug: 'support-llm-agent',
    group: 'procore',
    name: { en: 'Support LLM agent', es: 'Agente LLM de soporte' },
    summary: {
      en: 'Owned the trigger logic and output schema of an LLM agent for support in Procore’s in-app assistant, piloted with test accounts, and wrote the Python regression evaluation it had to pass before merging.',
      es: 'Definí la lógica de activación y el esquema de salida de un agente LLM de soporte en el asistente de Procore, en piloto con cuentas de prueba, y escribí en Python su evaluación de regresión previa al merge.',
    },
    stack: ['Python', 'LLM agent', 'Databricks'],
  },
  {
    slug: 'sample-projects-service',
    group: 'procore',
    name: { en: 'Sample projects for new accounts', es: 'Proyectos de ejemplo para cuentas nuevas' },
    summary: {
      en: 'One of two main engineers on a service that seeds new customer accounts with sample projects tailored to company type, replacing generic demo data that implementation managers fixed by hand. Updated its design record from proof of concept to general availability.',
      es: 'Uno de los dos ingenieros principales de un servicio que crea proyectos de ejemplo según el tipo de empresa, en lugar de datos genéricos que se corregían a mano. Actualicé su documento de diseño para pasar a disponibilidad general.',
    },
    stack: ['TypeScript', 'NestJS', 'AWS'],
  },
  {
    slug: 'onboarding-infrastructure',
    group: 'procore',
    name: { en: 'Onboarding services infrastructure', es: 'Infraestructura de los servicios de onboarding' },
    summary: {
      en: 'Set up infrastructure for account provisioning and new-customer setup services: Terraform, Helm and Argo CD, an Istio private gateway, and outbox tables with Debezium CDC to the data lake. Added availability and latency SLOs to four services.',
      es: 'Configuré la infraestructura de los servicios de aprovisionamiento de cuentas y configuración de clientes nuevos: Terraform, Helm y Argo CD, un gateway privado de Istio y tablas outbox con CDC de Debezium hacia el data lake. Agregué SLOs de disponibilidad y latencia a cuatro servicios.',
    },
    stack: ['Terraform', 'DynamoDB', 'Helm', 'Argo CD', 'Istio', 'Debezium'],
  },

  // DataHome
  {
    slug: 'trip-platform',
    group: 'datahome',
    name: { en: 'Trip platform for drivers and passengers', es: 'Plataforma de viajes para conductores y pasajeros' },
    summary: {
      en: 'Technical lead of a four-person team. Built the Android app for drivers and passengers with Stripe trip payments, reorganized the PHP web services into a Zend Framework backend, and built the platform dashboard.',
      es: 'Líder técnico de un equipo de cuatro personas. Desarrollé la app Android para conductores y pasajeros con pagos por Stripe, reorganicé los servicios web en PHP en un backend de Zend Framework y desarrollé el dashboard de la plataforma.',
    },
    stack: ['Kotlin', 'Java/Android', 'Stripe', 'PHP', 'Vue.js', 'PostgreSQL'],
  },
  {
    slug: 'driver-license-system',
    group: 'datahome',
    name: { en: 'Tabasco driver’s license system', es: 'Sistema de licencias de conducir de Tabasco' },
    summary: {
      en: 'Led the architecture and worked directly with the state government: hosting on Google Cloud with a VPN connection to government servers, an Android app that replaced the physical license and handled renewal payments, and an admin dashboard.',
      es: 'Lideré la arquitectura y trabajé directamente con el gobierno estatal: alojamiento en Google Cloud con conexión VPN a sus servidores, una app Android que reemplazaba la licencia física y cobraba la renovación, y un dashboard de administración.',
    },
    stack: ['GCP', 'Kotlin', 'Python/Django', 'Vue.js'],
  },
  {
    slug: 'vehicle-store',
    group: 'datahome',
    name: { en: 'Online vehicle store with bank financing', es: 'Tienda en línea de vehículos con financiamiento' },
    summary: {
      en: 'Designed and built an online vehicle store with inventory, where buyers applied for credit with one of México’s largest banks through its API. Sales closed in person.',
      es: 'Diseñé y desarrollé una tienda en línea de vehículos con inventario, donde los compradores solicitaban crédito a uno de los bancos más grandes de México vía su API. La venta se cerraba en persona.',
    },
    stack: ['Python/Django', 'Vue.js'],
  },

  // University
  {
    slug: 'myvitalbox-nutrition',
    group: 'university',
    name: { en: 'MyVitalBox: Nutrición', es: 'MyVitalBox: Nutrición' },
    summary: {
      en: 'Built an Android nutrition-tracking app as a research assistant at the GIIS research group.',
      es: 'Desarrollé una app Android de seguimiento nutricional como asistente de investigación en el grupo GIIS.',
    },
    stack: ['Java/Android', 'SQLite'],
  },

  // Personal
  {
    slug: 'cv-website',
    group: 'personal',
    name: { en: 'This CV website', es: 'Este sitio de CV' },
    summary: {
      en: 'Bilingual CV and projects site with server rendering, Schema.org data, an llms.txt file for AI tools, print-ready PDFs, and unit, end-to-end, and accessibility tests in CI.',
      es: 'Sitio bilingüe de CV y proyectos con renderizado en servidor, datos de Schema.org, un archivo llms.txt para herramientas de IA, PDF listos para imprimir y pruebas unitarias, end-to-end y de accesibilidad en CI.',
    },
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'next-intl', 'Vitest', 'Playwright'],
    links: [
      { label: { en: 'Source code', es: 'Código fuente' }, url: 'https://github.com/samsax/samuel-arenas-cv' },
    ],
  },
  {
    slug: 'build-order-overlay',
    group: 'personal',
    name: { en: 'Age of Empires II build order overlay', es: 'Overlay de builds para Age of Empires II' },
    summary: {
      en: 'Desktop overlay that walks through six build orders step by step with a timer. Electron shows the Next.js app in a small transparent, always-on-top window, and global keyboard shortcuts start, pause, advance, and reset it while the game runs.',
      es: 'Overlay de escritorio que guía seis builds paso a paso con un temporizador. Electron muestra la app de Next.js en una ventana pequeña, transparente y siempre visible, y atajos de teclado globales la inician, pausan, avanzan y reinician durante la partida.',
    },
    stack: ['Next.js', 'TypeScript', 'React', 'Electron'],
    links: [
      { label: { en: 'Live site', es: 'Sitio' }, url: 'https://build-order-assitant.vercel.app' },
      { label: { en: 'Source code', es: 'Código fuente' }, url: 'https://github.com/samsax/build-order-assitant' },
    ],
  },
];
