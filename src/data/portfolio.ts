export type ProjectVisibility = 'live' | 'open-source' | 'case-study';

export type ProjectVisualType = 'logistics' | 'hvac' | 'pwa' | 'ai';

export interface ProjectLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface FeaturedProject {
  id: string;
  code: string;
  year: string;
  category: string;
  title: string;
  subtitle: string;
  summary: string;
  impact: string[];
  stack: string[];
  visibility: ProjectVisibility;
  visibilityLabel: string;
  visual: ProjectVisualType;
  colSpan: 'wide' | 'narrow';
  links: ProjectLink[];
  confidentialNote?: string;
}

export interface SecondaryProject {
  id: string;
  year: string;
  category: string;
  title: string;
  description: string;
  highlights: string[];
  stack: string[];
  visibility: ProjectVisibility;
  visibilityLabel: string;
  links: ProjectLink[];
}

export interface ServiceItem {
  numeral: string;
  title: string;
  description: string;
  deliverables: string[];
}

export interface TimelineItem {
  period: string;
  role: string;
  organization: string;
  description: string;
  active?: boolean;
}

export const PROFILE = {
  brand: 'MIGUEL_BOHADA',
  fullName: 'Miguel Ángel Bohada López',
  headline: 'MIGUEL\nBOHADA',
  eyebrow: 'DESARROLLADOR FULL-STACK · COLOMBIA',
  tagline:
    'Diseño y construyo software a medida, sitios web corporativos de alto rendimiento y aplicaciones instalables (PWA) listas para producción.',
  availability: 'DISPONIBLE PARA PROYECTOS FREELANCE Y CONSULTORÍA',
  email: 'miguelbohada_8@hotmail.com',
  githubUrl: 'https://github.com/AngelRojo20',
  githubHandle: '@AngelRojo20',
  locationLabel: 'COLOMBIA · REMOTO LATAM / GLOBAL',
} as const;

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: 'trofica-ecosystem',
    code: '01',
    year: '2025 — 2026',
    category: 'SOFTWARE OPERATIVO EN PRODUCCIÓN',
    title: 'Ecosistema Logístico TROFICA',
    subtitle: 'Plataforma multi-app para logística de reciclaje, campo, bodega y administración',
    summary:
      'Participación activa en el desarrollo de un ecosistema empresarial compuesto por un panel administrativo, tres aplicaciones PWA de operación en campo/bodega con mapas interactivos y una API backend moderna en Go.',
    impact: [
      'Panel administrativo web (Angular + TypeScript) para control operativo y despacho.',
      'PWAs de campo y recepción en bodega (Next.js, React, TypeScript, Tauri y MapLibre GL).',
      'Migración incremental de servicios backend a Go + Docker con pruebas y controles de seguridad.',
    ],
    stack: ['Next.js', 'React', 'Angular', 'TypeScript', 'Go', 'Tauri', 'MapLibre GL', 'Docker'],
    visibility: 'case-study',
    visibilityLabel: 'CASO DE ESTUDIO · SIN CÓDIGO',
    visual: 'logistics',
    colSpan: 'wide',
    links: [],
    confidentialNote:
      'Repositorios privados bajo acuerdo organizacional. Se presenta únicamente la arquitectura general y el alcance técnico sin código ni datos internos.',
  },
  {
    id: 'aceaire-web',
    code: '02',
    year: '2026',
    category: 'WEB CORPORATIVA B2B · SEO',
    title: 'ACE AIRE S.A.S.',
    subtitle: 'Sitio institucional para ingeniería HVAC y refrigeración industrial',
    summary:
      'Sitio corporativo multipágina para una empresa colombiana con más de 40 años en climatización industrial. Enfocado en velocidad de carga, SEO estructurado, catálogo de servicios/proyectos y captación comercial.',
    impact: [
      'Arquitectura estática ultrarrápida con Astro y TypeScript.',
      'Secciones dedicadas a servicios, soluciones por sector, proyectos y contacto con backend PHP.',
      'Despliegue listo para producción (Vercel y cPanel).',
    ],
    stack: ['Astro', 'TypeScript', 'PHP', 'SEO', 'Vercel / cPanel'],
    visibility: 'live',
    visibilityLabel: 'EN VIVO',
    visual: 'hvac',
    colSpan: 'narrow',
    links: [
      { label: 'Ver sitio en vivo', href: 'https://aceaire-web.vercel.app', external: true },
      { label: 'Código en GitHub', href: 'https://github.com/AngelRojo20/aceaire-web', external: true },
    ],
  },
  {
    id: 'fotos-a-pdf',
    code: '03',
    year: '2026',
    category: 'PWA OFFLINE-FIRST · MÓVIL',
    title: 'Fotos a PDF',
    subtitle: 'App web instalable sin anuncios, sin registro y 100% privada',
    summary:
      'Herramienta móvil progresiva (PWA) para transformar fotos de la galería en documentos PDF directamente en el teléfono, sin subir archivos a internet y funcionando completamente sin conexión.',
    impact: [
      'Reordenamiento, rotación, ajuste automático horizontal/vertical y selección de tamaño de hoja.',
      'Historial local persistente para abrir, renombrar, descargar o compartir por Web Share API.',
      'Cero dependencias pesadas: experiencia móvil de alto contraste con Service Worker.',
    ],
    stack: ['JavaScript', 'PWA', 'Service Worker', 'Web Share API', 'CSS'],
    visibility: 'open-source',
    visibilityLabel: 'OPEN SOURCE',
    visual: 'pwa',
    colSpan: 'narrow',
    links: [
      { label: 'Código en GitHub', href: 'https://github.com/AngelRojo20/fotos-a-pdf', external: true },
    ],
  },
  {
    id: 'clasificador-commits-ia',
    code: '04',
    year: '2026',
    category: 'IA LOCAL · AUTOMATIZACIÓN',
    title: 'Clasificador de Commits con IA Local',
    subtitle: 'Servicio dockerizado con LLM privado vía Ollama y motor por reglas',
    summary:
      'Microservicio que analiza mensajes de commits Git y los clasifica automáticamente (feat, fix, docs, test, chore, refactor) ejecutando un modelo de lenguaje local sin costos por token ni exposición de datos a terceros.',
    impact: [
      'Inferencia privada con qwen2.5-coder:1.5b sobre Ollama con respaldo determinístico por reglas.',
      'Entorno reproducible de un comando con Docker Compose, scripts de diagnóstico y suite de pruebas.',
      'Base adaptable para automatizar clasificación documental, tickets o flujos internos con IA privada.',
    ],
    stack: ['Python 3.12', 'Ollama', 'LLM Local', 'Docker Compose', 'Shell', 'Tests'],
    visibility: 'open-source',
    visibilityLabel: 'OPEN SOURCE',
    visual: 'ai',
    colSpan: 'wide',
    links: [
      {
        label: 'Código en GitHub',
        href: 'https://github.com/AngelRojo20/clasificador-commits-proyecto',
        external: true,
      },
    ],
  },
];

export const SECONDARY_PROJECTS: SecondaryProject[] = [
  {
    id: 'proyecto-clinico',
    year: '2025 — 2026',
    category: 'SECTOR SALUD · FULL-STACK',
    title: 'Sistema de Gestión Clínica y Laboratorio',
    description:
      'Aplicación web contenerizada para el registro y trazabilidad de pacientes, personal técnico y muestras biológicas (estados, observaciones y control documental), complementada con arquitectura PHP 8.4 + MySQL 8 en Docker.',
    highlights: [
      'Modelo relacional completo: pacientes, técnicos, tipos de muestra y estados.',
      'Entorno dockerizado reproducible para desarrollo y despliegue.',
    ],
    stack: ['Laravel 12', 'PHP 8.4', 'TypeScript', 'Vite', 'MySQL', 'Docker'],
    visibility: 'open-source',
    visibilityLabel: 'OPEN SOURCE',
    links: [
      { label: 'Repo Laboratorio', href: 'https://github.com/AngelRojo20/proyecto-clinico', external: true },
      { label: 'Repo Pacientes', href: 'https://github.com/AngelRojo20/prueba-tecnica', external: true },
    ],
  },
  {
    id: 'salud-vital',
    year: '2025',
    category: 'GESTIÓN DE AGENDA · FULL-STACK',
    title: 'Salud Vital — Especialistas y Horarios',
    description:
      'Sistema administrativo separado en SPA y API REST para gestionar especialistas médicos, programación de horarios por día con validación automática de traslapes y borrado lógico con restauración.',
    highlights: [
      'Validación cliente-servidor con VineJS y manejo de estado en Pinia.',
      'Control de especialistas activos/inactivos con restauración segura.',
    ],
    stack: ['Vue 3', 'TypeScript', 'Vuetify 3', 'Pinia', 'AdonisJS v6', 'MySQL'],
    visibility: 'open-source',
    visibilityLabel: 'OPEN SOURCE',
    links: [
      { label: 'Frontend', href: 'https://github.com/AngelRojo20/examen-frontend', external: true },
      { label: 'Backend API', href: 'https://github.com/AngelRojo20/examen-backend', external: true },
    ],
  },
  {
    id: 'lingui-academy',
    year: '2025',
    category: 'PLATAFORMA WEB · TRABAJO EN EQUIPO',
    title: 'Lingui Academy',
    description:
      'Plataforma web educativa desarrollada de forma colaborativa con arquitectura desacoplada (frontend SPA en Vue 3 + backend API en AdonisJS). Participación directa en ambos lados del stack con más de 60 commits integrados.',
    highlights: [
      'Desarrollo coordinado en equipo sobre flujos Git, vistas reactivas y endpoints REST.',
      'Caso de estudio sin código público por privacidad del repositorio grupal.',
    ],
    stack: ['Vue 3', 'TypeScript', 'AdonisJS', 'REST API', 'Git Flow'],
    visibility: 'case-study',
    visibilityLabel: 'CASO DE ESTUDIO · PRIVADO',
    links: [],
  },
  {
    id: 'string-art-engine',
    year: '2026',
    category: 'INGENIERÍA CREATIVA · INTERACTIVO',
    title: 'Motor Geométrico String Art',
    description:
      'Componente visual interactivo construido en Vue 3 y Astro que calcula en tiempo real curvas envolventes matemáticas en SVG con paralaje reactivo al cursor y cálculo de distancia punto-segmento a 60 FPS.',
    highlights: [
      'Visible en tiempo real en la portada de este portafolio.',
      'Optimizado con requestAnimationFrame sin librerías pesadas de gráficos.',
    ],
    stack: ['Astro', 'Vue 3', 'SVG', 'Tailwind CSS', 'Geometría'],
    visibility: 'live',
    visibilityLabel: 'INTERACTIVO AQUÍ',
    links: [
      { label: 'Probar en inicio', href: '#inicio', external: false },
      { label: 'Código en GitHub', href: 'https://github.com/AngelRojo20/mi_portafolio', external: true },
    ],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    numeral: 'I.',
    title: 'SITIOS WEB CORPORATIVOS & SEO',
    description:
      'Páginas institucionales y landings diseñadas para cargar en milisegundos, posicionar en Google y convertir visitas en solicitudes comerciales.',
    deliverables: ['Astro / Next.js', 'SEO técnico', 'Formularios y analítica', 'Diseño responsive'],
  },
  {
    numeral: 'II.',
    title: 'SOFTWARE A MEDIDA & PANELES ADMIN',
    description:
      'Sistemas internos para digitalizar procesos de negocio: inventarios, logística, agendas, clínicas, clientes y reportes operativos.',
    deliverables: ['React / Vue / Angular', 'Laravel / AdonisJS / Go', 'Roles y permisos', 'Bases de datos SQL'],
  },
  {
    numeral: 'III.',
    title: 'APPS INSTALABLES (PWA OFFLINE)',
    description:
      'Aplicaciones web instalables en Android, iOS y escritorio que funcionan en campo incluso con señal inestable y sin costos de tiendas.',
    deliverables: ['Offline-first', 'Service Workers', 'Mapas y formularios móviles', 'Empaquetado Tauri'],
  },
  {
    numeral: 'IV.',
    title: 'APIS, DOCKER & AUTOMATIZACIÓN CON IA',
    description:
      'Integración de servicios, migración de backends, despliegues reproducibles con Docker y soluciones con modelos de IA locales o en la nube.',
    deliverables: ['APIs REST seguras', 'Docker & CI/CD', 'IA privada con Ollama', 'Integración de sistemas'],
  },
];

export const TIMELINE: TimelineItem[] = [
  {
    period: '2025 — PRESENTE',
    role: 'Desarrollador Full-Stack · Ecosistema TROFICA',
    organization: 'PROYECTO EMPRESARIAL EN PRODUCCIÓN',
    description:
      'Desarrollo continuo en múltiples repositorios productivos: panel administrativo en Angular, aplicaciones PWA de campo y bodega en Next.js/React/Tauri con mapas interactivos, y migración de servicios backend hacia Go.',
    active: true,
  },
  {
    period: '2025 — 2026',
    role: 'Desarrollador Web Independiente',
    organization: 'CLIENTES B2B & PRODUCTOS PROPIOS',
    description:
      'Construcción del sitio corporativo de ACE AIRE S.A.S. (Astro + SEO + PHP), herramientas móviles PWA offline-first (Fotos a PDF) y servicios contenerizados con IA local (Python + Ollama + Docker).',
  },
  {
    period: '2024 — 2025',
    role: 'Análisis y Desarrollo de Software (ADSO)',
    organization: 'SENA · PROYECTOS FULL-STACK APLICADOS',
    description:
      'Formación técnica y desarrollo de plataformas completas en equipo y de forma individual: sistemas para el sector salud (Laravel 12, Vue 3, AdonisJS, MySQL) y plataformas educativas full-stack.',
  },
];

export const CORE_STACK = [
  'TypeScript',
  'Next.js',
  'React',
  'Astro',
  'Vue 3',
  'Angular',
  'Go',
  'Node.js / AdonisJS',
  'PHP / Laravel',
  'Python',
  'MySQL / PostgreSQL',
  'Docker',
  'PWA / Tauri',
  'Ollama (IA Local)',
] as const;
