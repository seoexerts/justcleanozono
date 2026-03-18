/**
 * ╔═══════════════════════════════════════════════════════╗
 * ║  CONFIGURACIÓN CENTRAL DEL SITIO — src/config/site.ts ║
 * ║  Generado automáticamente · 18/3/2026             ║
 * ╚═══════════════════════════════════════════════════════╝
 */

export const siteConfig = {

  // ── Identidad del negocio ──────────────────────────────
  businessName:      'JustClean Ozono',
  businessNameLegal: 'JustClean',
  cif:   'B12345678',
  logo:  '/logo.png',

  // ── Servicio y área ────────────────────────────────────
  serviceType:  'Limpieza con Ozono: Desinfección y desodorización',
  area:         'Barcelona, municipios cercanos y todo Catalunya',
  mainCity:     'Barcelona',
  comarca:      'Barcelonés, Baix Llobregat, Maresme, Vallès Oriental, Vallès Occidental',
  foundingYear: '2018',

  // ── Contacto ──────────────────────────────────────────
  phone:    '602365996',
  email:    'info@justclean.es',
  whatsapp: '602365996',
  web:      'https://justclean.es',

  // ── Horario ───────────────────────────────────────────
  horario:      'Mo-Sa 09:00-20:00',
  horarioTexto: 'Lunes a Sábado, 9:00–20:00',
  horarioDias:  ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] as string[],
  horarioAbre:  '09:00',
  horarioCierra:'20:00',

  // ── SEO ───────────────────────────────────────────────
  description: 'Especialistas en servicios profesionales de limpieza con ozono en todo Barcelona y provincia. Presupuesto gratuito y garantía por escrito.',
  priceRange:  '€€',
  aggregateRating: {
    ratingValue:  4.9,
    reviewCount:  25,
    bestRating:   5,
    worstRating:  1,
  },

  // ── Colores corporativos ──────────────────────────────
  colorPrimary: '#0096c7',
  colorText:    '#0f172a',

  // ── Diseño visual ─────────────────────────────────────
  fontFamily:  'Nunito',
  designStyle: 'pill',
  brandIcon:   '⬢',
  mapZoom:     15,

  // ── SEO avanzado ──────────────────────────────────────
  titleFormula: 4,
  schemaType:  'CleaningService',
  // sectionOrder: orden y visibilidad de secciones en la home
  sectionOrder: ["servicios","proceso","beneficios","precios","zona","testimonios","faq"] as string[],

  // ── Navegación ────────────────────────────────────────
  navAbout:    'La empresa',
  navFaq:      'Dudas frecuentes',
  navCta:      'CONTACTAR',
  navCtaShort: 'CONTACTAR',
  navCtaEmoji: '⚡',

  // ── Enlaces externos ──────────────────────────────────
  externalLink1: { url: 'https://maps.app.goo.gl/9u5tMrCJgCBKFeMU8', anchor: 'Empresa especializada en limpieza y desinfección con ozono', rel: 'follow' },
  externalLink2: { url: 'https://www.justclean.es/', anchor: '© 2026 JustClean Barcelona ', rel: 'nofollow' },

  // ── Redes sociales ────────────────────────────────────
  social: {
    facebook:  '',
    instagram: '',
    linkedin:  '',
  },

  // ── Verificación de sitio ─────────────────────────────
  googleVerification: '"VecKxVtQt7zzzW_RNZbxeAsYQ66Ih20xCXJu00z2fAA" />',
  bingVerification:   '',

} as const;

export type SiteConfig = typeof siteConfig;
