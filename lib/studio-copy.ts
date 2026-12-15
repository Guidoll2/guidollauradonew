import type { Language } from '@/lib/types';

const es = {
  availability: 'Disponible para proyectos',
  founder: 'Trato directo conmigo, sin intermediarios.',
  prompt: '¿Qué necesitas construir?',
  tabs: {
    landing: 'Landing / web sencilla',
    bookings: 'Web / app profesional',
    shop: 'Tienda online · España',
    software: 'Software a medida',
  },
  build: 'Desarrollo',
  quote: 'Presupuesto según alcance',
  maintenance: 'Mantenimiento opcional',
  maintenanceByScope: 'Mantenimiento opcional según alcance',
  demo: 'Demo interactiva',
  landing: { title: 'Vista responsive', mobile: 'Móvil', desktop: 'Escritorio', headline: 'Un estudio local.' },
  bookings: { title: 'Agenda de ejemplo', slots: 'Horarios', selected: 'Horario seleccionado' },
  shop: {
    title: 'Compra de ejemplo', product: 'Cuaderno A5', quantity: 'Cantidad', fewer: 'Quitar una unidad', more: 'Añadir una unidad',
    total: 'Total', pay: 'Simular pago', done: 'Pago de prueba completado.',
  },
  software: { title: 'Flujo de trabajo', task: 'Revisar pedido', status: 'Estado', stages: ['Pendiente', 'En curso', 'Hecho'] },
};

export const studioCopy = {
  es,
  en: {
    availability: 'Available for projects',
    founder: 'You work directly with me.',
    prompt: 'What do you need to build?',
    tabs: {
      landing: 'Landing / simple site',
      bookings: 'Professional site / app',
      shop: 'Online shop · Spain',
      software: 'Custom software',
    },
    build: 'Development',
    quote: 'Quoted by scope',
    maintenance: 'Optional maintenance',
    maintenanceByScope: 'Optional maintenance by scope',
    demo: 'Interactive demo',
    landing: { title: 'Responsive preview', mobile: 'Mobile', desktop: 'Desktop', headline: 'A local studio.' },
    bookings: { title: 'Sample calendar', slots: 'Time slots', selected: 'Selected time' },
    shop: {
      title: 'Sample checkout', product: 'A5 notebook', quantity: 'Quantity', fewer: 'Remove one item', more: 'Add one item',
      total: 'Total', pay: 'Test checkout', done: 'Test payment complete.',
    },
    software: { title: 'Workflow', task: 'Review an order', status: 'Status', stages: ['To do', 'In progress', 'Done'] },
  },
  ca: {
    availability: 'Disponible per a projectes',
    founder: 'Tracte directe amb mi, sense intermediaris.',
    prompt: 'Què necessites desenvolupar?',
    tabs: {
      landing: 'Landing / web senzilla',
      bookings: 'Web / app professional',
      shop: 'Botiga en línia · Espanya',
      software: 'Programari a mida',
    },
    build: 'Desenvolupament',
    quote: 'Pressupost segons l’abast',
    maintenance: 'Manteniment opcional',
    maintenanceByScope: 'Manteniment opcional segons l’abast',
    demo: 'Demo interactiva',
    landing: { title: 'Vista adaptable', mobile: 'Mòbil', desktop: 'Escriptori', headline: 'Un estudi local.' },
    bookings: { title: 'Agenda de mostra', slots: 'Horaris', selected: 'Horari seleccionat' },
    shop: {
      title: 'Compra de mostra', product: 'Quadern A5', quantity: 'Quantitat', fewer: 'Treu una unitat', more: 'Afegeix una unitat',
      total: 'Total', pay: 'Simula el pagament', done: 'Pagament de prova completat.',
    },
    software: { title: 'Flux de treball', task: 'Revisa una comanda', status: 'Estat', stages: ['Pendent', 'En curs', 'Fet'] },
  },
} satisfies Record<Language, typeof es>;

export type StudioCopy = typeof es;
export type ServiceKind = keyof StudioCopy['tabs'];
