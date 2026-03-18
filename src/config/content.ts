/**
 * ╔══════════════════════════════════════════════════════════════╗
 * ║  CONTENIDO DEL SITIO — src/config/content.ts                ║
 * ║                                                              ║
 * ║  Todos los textos editables de la web están aquí.           ║
 * ║  Usa {{city}} donde quieras que aparezca la ciudad principal ║
 * ║  (se reemplaza automáticamente en tiempo de build).         ║
 * ╚══════════════════════════════════════════════════════════════╝
 */

export const content = {

  // ── Hero ──────────────────────────────────────────────────────
  hero: {
    eyebrow:     'Empresa especializada en limpieza con ozono en {{city}}',
    h1main:      'Limpieza con Ozono: Desinfección y Desodorización',
    h1accent:    'en Barcelona, Baix Llobregat y alrededores',
    description: 'JustClean ofrece soluciones profesionales de limpieza con ozono para eliminar malos olores y desinfectar a fondo en {{city}} y toda la provincia.  Utilizamos tecnología avanzada para garantizar una eliminación completa de bacterias, virus y alérgenos, dejando tus espacios seguros y saludables.',
    badge1:      'Presupuesto en 30 minutos',
    badge2:      'Más de 5 años desinfectando hogares en {{city}}',
    badge3:      'Certificación ISO 9001:2015',
    badge4:      'Servicio disponible en todo el Barcelonés y Maresme',
    cardStat:    '+300',
    cardLabel:   'viviendas desinfectadas en {{city}}',
  },

  // ── Beneficios (6 tarjetas) ────────────────────────────────────
  benefits: [
    {
      icon: 'shield',
      title:       'Desinfección total con ozono',
      description: 'Nuestra tecnología elimina el 99.9% de bacterias, virus y hongos, incluso en las zonas más difíciles de alcanzar de tu vivienda o local en {{city}}. Garantizamos una desinfección profunda que supera los métodos convencionales, protegiendo la salud de tu familia o empleados.',
    },
    {
      icon: 'clock',
      title:       'Rapidez y eficiencia',
      description: 'Ofrecemos servicios de limpieza con ozono rápidos y eficientes.  La mayoría de las viviendas se desinfectan en pocas horas, minimizando las molestias y permitiéndote recuperar tu espacio rápidamente, especialmente útil para negocios en {{city}}.',
    },
    {
      icon: 'check',
      title:       'Garantía profesional',
      description: 'Utilizamos equipos certificados y personal cualificado para asegurar resultados óptimos.  Cumplimos con los estándares de seguridad e higiene más exigentes del sector, brindándote la tranquilidad de un servicio realizado por expertos en Barcelona y sus alrededores.',
    },
    {
      icon: 'box',
      title:       'Cobertura integral',
      description: 'Servicio disponible en {{city}}, Sant Adrià de Besòs, Esplugues de Llobregat, Mataró y otras localidades del Baix Llobregat, Maresme y Vallès Oriental.  Nos desplazamos a tu domicilio o local para ofrecerte la mejor solución de limpieza con ozono.',
    },
    {
      icon: 'heart',
      title:       'Atención personalizada',
      description: 'Nos preocupamos por tus necesidades específicas. Ofrecemos un trato cercano y profesional, adaptando nuestros servicios a tus requerimientos particulares en el área metropolitana de Barcelona.',
    },
    {
      icon: 'users',
      title:       'Equipo experto y formado',
      description: 'Contamos con un equipo de técnicos especializados en limpieza con ozono, con amplia experiencia en la desinfección de viviendas, oficinas, restaurantes y vehículos en {{city}}. Formación continua para garantizar los mejores resultados.',
    }
  ],

  // ── Servicios (tarjetas del inicio) ───────────────────────────
  serviceSummaries: [
    {
      slug:        'eliminacion-de-malos-olores-con-ozono',
      nombre:      'Eliminación de malos olores con ozono',
      description: '¿Malos olores persistentes en su hogar o negocio en Barcelona? JustClean elimina eficazmente olores a humedad, cocina y animales con tecnología de ozono. Ofrecemos un servicio profesional para neutralizar completamente los molestos echos que afectan a la calidad del aire en toda el área metropolitana de Barcelona.',
      features:    ['Generación de ozono concentrado y controlado', 'Eliminación de bacterias y virus responsables de los olores', 'Cobertura en Barcelona, Baix Llobregat, Maresme, Vallès Oriental y Occidental', 'Servicio rápido y sin residuos químicos'],
      featured:    true,
      ctaPage:     true,
    },
    {
      slug:        'desinfeccion-profesional-de-viviendas-y-locales',
      nombre:      'Desinfección profesional de viviendas y locales',
      description: 'Garantiza la higiene y seguridad de tu espacio en Barcelona con nuestros servicios de desinfección profesional. JustClean aplica protocolos avanzados para eliminar gérmenes, virus y bacterias que pueden comprometer la salud de tus empleados o clientes en toda el comarca del Barcelonés.',
      features:    ['Uso de desinfectantes homologados por el Ministerio de Sanidad', 'Cobertura completa de superficies y áreas difíciles de alcanzar', 'Amplia cobertura en Barcelona y sus alrededores', 'Certificado de desinfección para tu tranquilidad'],
      featured:    true,
      ctaPage:     true,
    },
    {
      slug:        'tratamiento-de-olores-por-tabaco-humedad-mascotas-y-orina',
      nombre:      'Tratamiento de olores por tabaco humedad mascotas y orina',
      description: '¿Los olores a tabaco, humedad, mascotas o orina te molestan en tu vivienda en Barcelona? JustClean utiliza la tecnología del ozono para neutralizar estos efluvios incrustados, devolviendo frescura y bienestar a tus espacios. Cubrimos toda la provincia de Barcelona.',
      features:    ['Tratamiento específico para cada tipo de olor', 'Eliminación de alérgenos y toxinas', 'Cobertura en Vallès Oriental, Vallès Occidental y Maresme', 'Servicio discreto y profesional'],
      featured:    true,
      ctaPage:     true,
    },
    {
      slug:        'limpieza-y-desinfeccion-de-pisos-insalubres',
      nombre:      'Limpieza y desinfección de pisos insalubres',
      description: 'JustClean se especializa en la limpieza profunda y desinfección de pisos insalubres en Barcelona, eliminando suciedad incrustada, olores desagradables y posibles focos infecciosos. Ofrecemos soluciones integrales para devolver higiene y habitabilidad a tu propiedad en el Baix Llobregat.',
      features:    ['Eliminación de residuos orgánicos y materia fecal', 'Desinfección completa con productos específicos', 'Cobertura rápida en Barcelona ciudad y alrededores', 'Servicio confidencial y profesional'],
      featured:    true,
      ctaPage:     true,
    },
    {
      slug:        'desinfeccion-de-coches-furgonetas-y-flotas',
      nombre:      'Desinfección de coches furgonetas y flotas',
      description: 'Mantén la higiene en tus vehículos con JustClean. Ofrecemos servicios profesionales de desinfección para coches, furgonetas y flotas de vehículos en Barcelona, eliminando bacterias, virus y olores desagradables. Cobertura en toda el área del Barcelonés.',
      features:    ['Desinfección completa del habitáculo y sistema de ventilación', 'Eliminación de alérgenos y ácaros', 'Cobertura en Barcelona y municipios adyacentes', 'Servicio a domicilio para tu comodidad'],
      featured:    true,
      ctaPage:     true,
    },
    {
      slug:        'desinfeccion-para-oficinas-restaurantes-y-hoteles',
      nombre:      'Desinfección para oficinas restaurantes y hoteles',
      description: 'Garantiza la seguridad de tus clientes y empleados con nuestros servicios de desinfección profesional en Barcelona. JustClean ofrece soluciones personalizadas para oficinas, restaurantes y hoteles en el Vallès Oriental, eliminando riesgos sanitarios y creando un ambiente saludable.',
      features:    ['Cumplimiento de normativas sanitarias locales', 'Desinfección de superficies de alto contacto', 'Cobertura amplia en la provincia de Barcelona', 'Servicios adaptados a tus necesidades específicas'],
      featured:    true,
      ctaPage:     true,
    }
  ],

  // ── Textos de secciones ───────────────────────────────────────
  sections: {
    beneficiosSub:  'Más de 10 años de experiencia. Equipo propio, sin subcontratas y con gestión de residuos certificada.',
    serviciosSub:   'Todo lo que necesitas para dejar el inmueble listo.',
    testimoniosSub: 'Más de 500 familias y empresas han confiado en nosotros.',
    zonaComarca:    'de la comarca',
    zonaBarrios:    'También en los barrios de {{city}}:',
    preciosSub:     'Presupuesto final gratuito y sin compromiso. Estos precios son orientativos — el coste real depende del volumen y accesibilidad.',
    preciosNota:    'Precios orientativos para {{city}}. El presupuesto definitivo se calcula según el volumen real, accesibilidad y distancia al punto limpio. Siempre gratuito y sin compromiso.',
    faqSub:         'Resolvemos las dudas más habituales antes de contratar el servicio.',
  },

  // ── Testimonios (4) ───────────────────────────────────────────
  testimonials: [
    {
      initials: 'MC',
      name:     'María C.',
      location: 'Sarrià-Sant Gervasi, {{city}}',
      service:  'Desinfección de vivienda con ozono',
      quote:    'Después de tener problemas de humedad y malos olores en mi casa de Sarrià, JustClean me salvó. El servicio fue rápido, eficiente y el olor a humedad desapareció por completo.',
    },
    {
      initials: 'JR',
      name:     'Jordi R.',
      location: 'Gracia, {{city}}',
      service:  'Eliminación de olores por mascotas con ozono',
      quote:    'El equipo de JustClean fue muy profesional y me explicó detalladamente cómo funciona la limpieza con ozono. El olor a orina de mi perro desapareció en una sola sesión.',
    },
    {
      initials: 'AL',
      name:     'Ana L.',
      location: 'Sant Martí, {{city}}',
      service:  'Desinfección de oficina con ozono',
      quote:    'Necesitaba desinfectar mi oficina rápidamente para proteger a mis empleados. JustClean me ofreció un precio muy competitivo y el servicio fue impecable.',
    },
    {
      initials: 'PG',
      name:     'Pedro G.',
      location: 'Horta-Guinardó, {{city}}',
      service:  'Limpieza de piso insalubre con ozono',
      quote:    'Recomiendo a JustClean a todos mis conocidos. Su servicio es excelente y siempre responden rápido a mis solicitudes.',
    }
  ],

  // ── Precios (3 tramos) ────────────────────────────────────────
  pricing: [
    {
      tipo:      'Desinfección básica (hasta 50m²)',
      precio:    'desde 250 €',
      highlight: false,
      features:  ['Eliminación de olores superficiales', 'Desinfección de superficies principales', 'Tratamiento inicial de humedad'],
    },
    {
      tipo:      'Desinfección completa (hasta 100m²)',
      precio:    'desde 450 €',
      highlight: true,
      badge:     'Más solicitado',
      features:  ['Eliminación total de olores y bacterias', 'Desinfección profunda de todas las superficies', 'Tratamiento de zonas problemáticas', 'Certificado de desinfección'],
    },
    {
      tipo:      'Desinfección integral (más de 100m²)',
      precio:    'Presupuesto personalizado',
      highlight: false,
      features:  ['Adaptado a tus necesidades específicas', 'Servicio completo con análisis previo', 'Tratamiento preventivo contra la reaparición de malos olores', 'Información detallada del proceso'],
    }
  ],

  // ── Preguntas frecuentes (6) ──────────────────────────────────
  faqs: [
    {
      pregunta:  '¿Cuánto cuesta una desinfección con ozono en {{city}}?',
      respuesta: 'El precio varía según el tamaño y el estado de la vivienda o local. Un tratamiento básico para una vivienda de hasta 50m² puede costar desde 250€, mientras que una desinfección completa podría estar entre 450€ y 650€.  Solicita un presupuesto sin compromiso y te daremos un precio ajustado a tus necesidades.',
    },
    {
      pregunta:  '¿Cuánto tarda la limpieza con ozono en {{city}}?',
      respuesta: 'La duración del tratamiento depende de la superficie y el nivel de suciedad. En general, una vivienda pequeña se desinfecta en aproximadamente 2-4 horas. Es importante ventilar el espacio después del tratamiento durante al menos una hora.',
    },
    {
      pregunta:  '¿Qué incluye el servicio de eliminación de olores con ozono en {{city}}?',
      respuesta: 'Nuestro servicio incluye la evaluación previa del problema, la aplicación de ozono a través de equipos profesionales, la ventilación posterior y un informe detallado con recomendaciones para prevenir la reaparición de los malos olores. También ofrecemos tratamiento específico contra humedades.',
    },
    {
      pregunta:  '¿Trabajáis en toda la comarca de {{city}}?',
      respuesta: 'Sí, cubrimos todo el Barcelonés, Baix Llobregat (Esplugues de Llobregat, Sant Adrià de Besòs), Maresme (Mataró) y Vallès Oriental.  Consulta nuestra área de cobertura completa en la página web.',
    },
    {
      pregunta:  '¿Qué debo hacer antes de la limpieza con ozono?',
      respuesta: 'Se recomienda retirar objetos personales sensibles al ozono, como plantas o mascotas. Es importante que el espacio esté lo más vacío posible para facilitar la aplicación del tratamiento y garantizar su eficacia.',
    },
    {
      pregunta:  '¿Es seguro el ozono para los humanos y las mascotas?',
      respuesta: 'El ozono es completamente seguro si se utiliza correctamente por personal capacitado. Después del tratamiento, es necesario ventilar el espacio para eliminar cualquier residuo de ozono antes de permitir la entrada de personas o animales.',
    }
  ],

  // ── Proceso de trabajo (4 pasos) ──────────────────────────────
  proceso: [
    {
      titulo:      '1. Contacto y presupuesto gratuito',
      descripcion: 'Llámanos o rellena nuestro formulario online para solicitar un presupuesto sin compromiso. Te responderemos en menos de 30 minutos y te informaremos sobre nuestros servicios de limpieza con ozono en {{city}}.',
    },
    {
      titulo:      '2. Evaluación del espacio',
      descripcion: 'Uno de nuestros técnicos visitará tu vivienda o local para evaluar el problema, determinar la extensión de la desinfección necesaria e identificar posibles fuentes de malos olores. Se realiza en Barcelona y alrededores.',
    },
    {
      titulo:      '3. Aplicación del tratamiento con ozono',
      descripcion: 'Nuestro equipo aplicará el ozono utilizando equipos profesionales, asegurando una cobertura completa y una eliminación eficaz de bacterias, virus y hongos. Seguimos protocolos estrictos para garantizar la seguridad y eficacia del proceso.',
    },
    {
      titulo:      '4. Ventilación y certificado de desinfección',
      descripcion: 'Una vez finalizado el tratamiento, te indicaremos cómo ventilar correctamente el espacio. Te proporcionaremos un certificado de desinfección como prueba de que se han cumplido los estándares de calidad.',
    }
  ],

} as const;

export type Content = typeof content;
