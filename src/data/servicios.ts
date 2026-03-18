/**
 * Catálogo global de servicios — generado por IA · 18/3/2026
 * Los textos admiten variables {ciudad}, {provincia}, {empresa}.
 */

export interface FAQ { pregunta: string; respuesta: string; }
export interface PasosProceso { titulo: string; descripcion: string; }
export interface ServicioBase {
  slug: string; nombre: string;
  descripcionCorta: string; descripcionLarga: string;
  beneficios: string[]; proceso: PasosProceso[]; faqs: FAQ[];
}

export const servicios: ServicioBase[] = [
  {
    "slug": "eliminacion-de-malos-olores-con-ozono",
    "nombre": "Eliminación de malos olores con ozono",
    "descripcionCorta": "Eliminamos malos olores con ozono en {ciudad} de forma rápida y eficaz. ¡Llámanos hoy mismo!",
    "descripcionLarga": "En JustClean, somos expertos en limpieza con ozono para eliminar olores persistentes en hogares, oficinas e industrias en {ciudad} ({provincia}). Utilizamos equipos profesionales de generación de ozono para neutralizar olores de origen orgánico (humedad, tabaco, mascotas) e inorgánico (moho, amianto).  Nuestra tecnología elimina bacterias y virus, desinfectando a fondo el ambiente. Contáctanos para un presupuesto sin compromiso.",
    "beneficios": [
      "Eliminación completa de olores en viviendas de {ciudad}.",
      "Desinfección profunda con tecnología de ozono para eliminar alérgenos.",
      "Cobertura rápida y eficiente en {ciudad} y toda la provincia de {provincia}.",
      "Certificación de nuestros equipos de generación de ozono, garantizando resultados óptimos.",
      "Tratamientos desde 49€, adaptados a tus necesidades."
    ],
    "proceso": [
      {
        "titulo": "Contacto y presupuesto gratuito",
        "descripcion": "Llámanos o escríbenos. Respondemos en menos de 2 horas en {ciudad} y provincia."
      },
      {
        "titulo": "Evaluación del problema y diseño del tratamiento",
        "descripcion": "Analizamos la fuente y tipo de olor para determinar la concentración óptima de ozono y tiempo de exposición, aplicando técnicas de desodorización molecular."
      },
      {
        "titulo": "Aplicación controlada de ozono",
        "descripcion": "Utilizamos generadores de ozono profesionales para saturar el espacio a tratar, garantizando una eliminación completa de olores y microorganismos.  Se asegura la seguridad del proceso mediante protocolos específicos."
      },
      {
        "titulo": "Ventilación y verificación de resultados",
        "descripcion": "Una vez finalizado el tratamiento, se ventila el área para eliminar el exceso de ozono y se verifica la ausencia total de malos olores en {ciudad}. Entrega de informe técnico."
      }
    ],
    "faqs": [
      {
        "pregunta": "¿Cuánto cuesta eliminación de malos olores con ozono en {ciudad}?",
        "respuesta": "El precio varía según el tamaño del espacio, la intensidad del olor y su origen. Ofrecemos presupuestos a partir de 49€ para viviendas pequeñas y hasta 250€ para locales comerciales en {ciudad}."
      },
      {
        "pregunta": "¿Cuánto tarda eliminación de malos olores con ozono en {ciudad}?",
        "respuesta": "El tiempo de tratamiento oscila entre 30 minutos y varias horas, dependiendo del tamaño del espacio y la concentración de olor.  Generalmente, el proceso completo dura entre 1 y 2 horas."
      },
      {
        "pregunta": "¿Qué incluye el servicio en {ciudad}?",
        "respuesta": "Incluye la evaluación inicial, generación de ozono con equipos profesionales, desinfección completa del ambiente, ventilación final y un informe técnico detallado sobre el tratamiento aplicado. También se garantiza la eliminación de bacterias, virus y alérgenos."
      },
      {
        "pregunta": "¿Trabajáis en toda la provincia de {provincia}?",
        "respuesta": "Sí, cubrimos toda la provincia de {provincia}, incluyendo municipios como [Municipio 1], [Municipio 2] y [Municipio 3].  Ofrecemos servicio a domicilio para una mayor comodidad."
      }
    ]
  },
  {
    "slug": "desinfeccion-profesional-de-viviendas-y-locales",
    "nombre": "Desinfección profesional de viviendas y locales",
    "descripcionCorta": "Servicio de desinfección profesional en {ciudad} para hogares y negocios, elimina virus y bacterias garantizando la salud de tu entorno.",
    "descripcionLarga": "En {empresa}, especialistas en Limpieza con Ozono: Desinfección y desodorización en {ciudad} ({provincia}), ofrecemos soluciones integrales para eliminar gérmenes, virus y olores persistentes. Utilizamos tecnología avanzada de ozonización que garantiza una desinfección profunda y segura, ideal para viviendas, oficinas, comercios y espacios públicos.  Nos diferenciamos por nuestra atención personalizada y el uso exclusivo de productos ecológicos, protegiendo tu salud y el medio ambiente.",
    "beneficios": [
      "Eliminación completa de virus como COVID-19 en {ciudad}.",
      "Desodorización profunda con tecnología de ozono, neutralizando olores desagradables.",
      "Cobertura en {ciudad} y toda la provincia de {provincia}, incluyendo municipios como [mencionar 3 municipios cercanos].",
      "Certificación de nuestros procesos de desinfección según normativa vigente.",
      "Precios competitivos desde 45€/m2, con presupuestos personalizados y sin compromiso en {ciudad}."
    ],
    "proceso": [
      {
        "titulo": "Contacto y presupuesto gratuito",
        "descripcion": "Llámanos o escríbenos. Respondemos en menos de 2 horas en {ciudad} y provincia."
      },
      {
        "titulo": "Evaluación inicial del espacio",
        "descripcion": "Analizamos la superficie a desinfectar, identificamos los puntos críticos y determinamos el nivel de contaminación para un tratamiento preciso con ozono."
      },
      {
        "titulo": "Aplicación de la tecnología de ozono",
        "descripcion": "Generamos ozono en el ambiente mediante equipos profesionales, asegurando una distribución uniforme y eliminando microorganismos a nivel celular. Se asegura la seguridad del proceso con protocolos establecidos."
      },
      {
        "titulo": "Ventilación y verificación",
        "descripcion": "Una vez finalizado el proceso de desinfección, se ventila el espacio para eliminar el exceso de ozono. Verificamos los resultados mediante pruebas microbiológicas en {ciudad}."
      }
    ],
    "faqs": [
      {
        "pregunta": "¿Cuánto cuesta desinfección profesional de viviendas y locales en {ciudad}?",
        "respuesta": "El precio varía según la superficie, el nivel de suciedad y la complejidad del trabajo. Generalmente, oscila entre 45€/m2 y 75€/m2. Ofrecemos presupuestos personalizados sin compromiso."
      },
      {
        "pregunta": "¿Cuánto tarda desinfección profesional de viviendas y locales en {ciudad}?",
        "respuesta": "El tiempo de desinfección depende del tamaño del espacio y el nivel de contaminación. Un piso pequeño puede tardar entre 30 minutos y 1 hora, mientras que un local comercial podría requerir hasta 4 horas."
      },
      {
        "pregunta": "¿Qué incluye el servicio en {ciudad}?",
        "respuesta": "Nuestros servicios incluyen la evaluación inicial, la generación de ozono con equipos profesionales, la desinfección completa de todas las superficies y la entrega de un certificado de desinfección. Utilizamos productos ecológicos y seguros para personas, mascotas y el medio ambiente."
      },
      {
        "pregunta": "¿Trabajáis en toda la provincia de {provincia}?",
        "respuesta": "Sí, ofrecemos nuestros servicios de desinfección profesional en toda la provincia de {provincia}, incluyendo municipios como [mencionar 3 municipios cercanos], garantizando un servicio rápido y eficiente."
      }
    ]
  },
  {
    "slug": "tratamiento-de-olores-por-tabaco-humedad-mascotas-y-orina",
    "nombre": "Tratamiento de olores por tabaco humedad mascotas y orina",
    "descripcionCorta": "Eliminamos olores persistentes de tabaco, humedad, mascotas y orina en {ciudad} con resultados garantizados. ¡Solicita tu presupuesto!",
    "descripcionLarga": "En {empresa}, especialistas en limpieza con ozono en {ciudad} ({provincia}), eliminamos eficazmente los molestos olores causados por el tabaco, la humedad, las mascotas y la orina. Nuestro tratamiento de desodorización con ozono neutraliza las moléculas olorosas a nivel molecular, dejando un ambiente fresco y saludable.  Utilizamos tecnología de vanguardia para una limpieza profunda y duradera, ideal para hogares, oficinas y vehículos en toda la zona.",
    "beneficios": [
      "Eliminación completa de olores persistentes en viviendas de {ciudad}.",
      "Desinfección profunda con ozono, eliminando bacterias y alérgenos.",
      "Cobertura rápida y eficiente en {ciudad} y toda la provincia de {provincia}.",
      "Certificación de nuestros equipos de generación de ozono para máxima seguridad y eficacia.",
      "Tratamientos desde 99€, adaptados a tus necesidades y presupuesto."
    ],
    "proceso": [
      {
        "titulo": "Contacto y Presupuesto Gratuito",
        "descripcion": "Llámanos o escríbenos. Respondemos en menos de 2 horas en {ciudad} y provincia."
      },
      {
        "titulo": "Evaluación Inicial del Nivel de Olor",
        "descripcion": "Analizamos la intensidad y origen de los olores utilizando un medidor de olor para determinar el tiempo y concentración de ozono necesaria.  Se evalúa la presencia de moho, bacterias y otros contaminantes que contribuyen al problema."
      },
      {
        "titulo": "Aplicación del Tratamiento con Ozono",
        "descripcion": "Generamos ozono mediante equipos profesionales y lo distribuimos uniformemente en el área afectada, asegurando una penetración profunda y eficaz.  Se siguen protocolos de seguridad para proteger personas y mascotas durante el proceso."
      },
      {
        "titulo": "Ventilación y Verificación Final",
        "descripcion": "Una vez finalizado el tratamiento, se ventila la zona para eliminar el exceso de ozono. Se verifica la ausencia total de olores persistentes y se proporciona un informe detallado del servicio realizado en {ciudad}."
      }
    ],
    "faqs": [
      {
        "pregunta": "¿Cuánto cuesta tratamiento de olores por tabaco humedad mascotas y orina en {ciudad}?",
        "respuesta": "El precio varía entre 99€ y 300€, dependiendo del tamaño de la superficie a tratar, la intensidad de los olores y el grado de contaminación. Ofrecemos presupuestos personalizados sin compromiso."
      },
      {
        "pregunta": "¿Cuánto tarda tratamiento de olores por tabaco humedad mascotas y orina en {ciudad}?",
        "respuesta": "El proceso completo suele durar entre 2 y 4 horas, incluyendo la aplicación del ozono y el tiempo de ventilación posterior. En casos más extremos, puede requerir una segunda sesión."
      },
      {
        "pregunta": "¿Qué incluye el servicio en {ciudad}?",
        "respuesta": "Nuestro servicio incluye la evaluación inicial, la generación de ozono con equipos profesionales, la desinfección completa del área afectada y un informe detallado del tratamiento realizado.  Utilizamos productos seguros para personas y mascotas y garantizamos la eliminación total de olores."
      },
      {
        "pregunta": "¿Trabajáis en toda la provincia de {provincia}?",
        "respuesta": "Sí, ofrecemos nuestros servicios de limpieza con ozono en {ciudad}, Almería, Granada, Córdoba, Jaén, Málaga y Sevilla.  También atendemos municipios cercanos a estas ciudades."
      }
    ]
  },
  {
    "slug": "limpieza-y-desinfeccion-de-pisos-insalubres",
    "nombre": "Limpieza y desinfección de pisos insalubres",
    "descripcionCorta": "Necesitas limpieza urgente de pisos insalubres en {ciudad}? ¡{empresa} te ayuda a recuperar tu hogar!",
    "descripcionLarga": "En {empresa}, entendemos la dificultad que supone lidiar con un piso insalubre. Ofrecemos servicios especializados de limpieza y desinfección profunda con ozono en {ciudad} ({provincia}), eliminando olores, bacterias y moho de forma segura y eficaz. Nuestro equipo utiliza técnicas avanzadas de descontaminación para garantizar un ambiente limpio y saludable, devolviendo la funcionalidad a tu propiedad.",
    "beneficios": [
      "Eliminación completa de malos olores e infestaciones en {ciudad}.",
      "Desinfección profunda con ozono, eliminando gérmenes y alérgenos.",
      "Cobertura integral en {ciudad} y toda la provincia de {provincia}, llegando a municipios como [ejemplo municipio 1] y [ejemplo municipio 2].",
      "Utilizamos productos desinfectantes homologados y respetuosos con el medio ambiente, garantizando resultados seguros y duraderos.",
      "Presupuestos personalizados desde 90€, con disponibilidad inmediata en {ciudad}."
    ],
    "proceso": [
      {
        "titulo": "Contacto y Evaluación Inicial",
        "descripcion": "Llámanos o escríbenos. Respondemos en menos de 2 horas en {ciudad} y provincia para evaluar la situación."
      },
      {
        "titulo": "Planificación del Tratamiento con Ozono",
        "descripcion": "Determinamos el grado de insalubridad y elaboramos un plan de limpieza específico que incluye la aplicación controlada de ozono, eliminando bacterias y hongos a nivel molecular."
      },
      {
        "titulo": "Ejecución Profesional de Limpieza y Desinfección",
        "descripcion": "Nuestro equipo aplica técnicas profesionales de limpieza con productos especializados y genera ozono para una desinfección completa. Se presta especial atención a zonas difíciles como grietas, rincones y debajo de alfombras."
      },
      {
        "titulo": "Verificación y Entrega del Informe",
        "descripcion": "Realizamos una verificación final para asegurar la eliminación de olores y gérmenes. Te entregamos un informe detallado del servicio realizado en {ciudad}."
      }
    ],
    "faqs": [
      {
        "pregunta": "¿Cuánto cuesta limpieza y desinfección de pisos insalubres en {ciudad}?",
        "respuesta": "El precio varía según el tamaño del piso, el grado de suciedad e infestación. Un presupuesto orientativo oscila entre 90€ y 350€. Ofrecemos presupuestos gratuitos y sin compromiso."
      },
      {
        "pregunta": "¿Cuánto tarda limpieza y desinfección de pisos insalubres en {ciudad}?",
        "respuesta": "La duración del servicio depende de la magnitud del problema. Un piso con suciedad leve puede tardar entre 2 y 4 horas, mientras que un caso más complejo podría requerir hasta 8 horas."
      },
      {
        "pregunta": "¿Qué incluye el servicio en {ciudad}?",
        "respuesta": "Incluye evaluación inicial, limpieza profunda con productos desinfectantes, aplicación de ozono para desinfección y desodorización, eliminación de residuos y entrega de informe detallado. Utilizamos equipos profesionales de generación de ozono y personal cualificado."
      },
      {
        "pregunta": "¿Trabajáis en toda la provincia de {provincia}?",
        "respuesta": "Sí, ofrecemos nuestros servicios de limpieza y desinfección con ozono en toda la provincia de {provincia}, incluyendo municipios como [ejemplo municipio 3], [ejemplo municipio 4] y [ejemplo municipio 5]."
      }
    ]
  },
  {
    "slug": "desinfeccion-de-coches-furgonetas-y-flotas",
    "nombre": "Desinfección de coches furgonetas y flotas",
    "descripcionCorta": "Desinfección profesional de coches, furgonetas y flotas en {ciudad} para eliminar bacterias, virus y olores.",
    "descripcionLarga": "En JustClean, nos especializamos en limpieza con ozono para ofrecer una desinfección completa y eficaz de vehículos en {ciudad} ({provincia}). Nuestro tratamiento elimina microorganismos como el COVID-19, moho y alérgenos, dejando un ambiente limpio y saludable.  Utilizamos tecnología avanzada de generación de ozono para garantizar resultados superiores y duraderos. Contacta con nosotros para un presupuesto sin compromiso.",
    "beneficios": [
      "Eliminación total de olores persistentes en {ciudad}.",
      "Desinfección profunda con tecnología de ozono, eliminando virus y bacterias.",
      "Cobertura en {ciudad} y toda la provincia de {provincia}, adaptándonos a tus necesidades.",
      "Certificación de nuestros procesos de desinfección para garantizar la máxima calidad.",
      "Servicio rápido: desinfección completa en tan solo 2-4 horas, dependiendo del tamaño del vehículo."
    ],
    "proceso": [
      {
        "titulo": "Contacto y presupuesto gratuito",
        "descripcion": "Llámanos o escríbenos. Respondemos en menos de 2 horas en {ciudad} y provincia."
      },
      {
        "titulo": "Evaluación inicial y preparación",
        "descripcion": "Analizamos el estado del vehículo y preparamos la zona para la aplicación del ozono, protegiendo los componentes sensibles con film protector."
      },
      {
        "titulo": "Generación de Ozono y desinfección",
        "descripcion": "Liberamos ozono en el interior del vehículo durante un tiempo determinado, garantizando una penetración completa y eliminando microorganismos incluso en las zonas más difíciles de alcanzar. Se controla la concentración de ozono para seguridad."
      },
      {
        "titulo": "Ventilación final y entrega",
        "descripcion": "Una vez completada la desinfección, ventilamos el vehículo para eliminar los restos de ozono y entregamos un informe detallado del tratamiento realizado en {ciudad}."
      }
    ],
    "faqs": [
      {
        "pregunta": "¿Cuánto cuesta desinfección de coches furgonetas y flotas en {ciudad}?",
        "respuesta": "El precio varía entre 50€ y 150€ según el tamaño del vehículo, nivel de suciedad y tipo de desinfección necesaria. Ofrecemos presupuestos personalizados."
      },
      {
        "pregunta": "¿Cuánto tarda desinfección de coches furgonetas y flotas en {ciudad}?",
        "respuesta": "La desinfección básica suele tardar entre 2 y 4 horas, mientras que los vehículos con suciedad incrustada o problemas de moho pueden requerir más tiempo."
      },
      {
        "pregunta": "¿Qué incluye el servicio en {ciudad}?",
        "respuesta": "El servicio incluye la desinfección completa del interior del vehículo con ozono, eliminando bacterias, virus, hongos y olores. También se realiza una limpieza superficial para eliminar suciedad visible y se proporciona un informe detallado."
      },
      {
        "pregunta": "¿Trabajáis en toda la provincia de {provincia}?",
        "respuesta": "Sí, ofrecemos nuestros servicios de desinfección de vehículos en toda la provincia de {provincia}, incluyendo municipios como [Nombre Municipio 1], [Nombre Municipio 2] y [Nombre Municipio 3]."
      }
    ]
  },
  {
    "slug": "desinfeccion-para-oficinas-restaurantes-y-hoteles",
    "nombre": "Desinfección para oficinas restaurantes y hoteles",
    "descripcionCorta": "Servicio de desinfección profesional para oficinas, restaurantes y hoteles en {ciudad} con resultados garantizados.",
    "descripcionLarga": "En JustClean nos especializamos en limpieza con ozono: desinfección y desodorización integral para entornos profesionales. Ofrecemos soluciones personalizadas a empresas en {ciudad} ({provincia}) que buscan eliminar bacterias, virus y olores persistentes de sus instalaciones. Nuestro proceso utiliza tecnología avanzada de ozono, garantizando una desinfección profunda y respetuosa con el medio ambiente, ideal para restaurantes, hoteles y oficinas donde la higiene es primordial. Contacta con nosotros para un presupuesto sin compromiso.",
    "beneficios": [
      "Eliminación completa de patógenos en oficinas y comercios de {ciudad}.",
      "Desodorización eficaz con tecnología de ozono, eliminando olores a comida, humedad y suciedad.",
      "Cobertura profesional en {ciudad} y toda la provincia de {provincia}, adaptándonos a tus necesidades.",
      "Certificación de nuestros procesos de desinfección garantizando resultados óptimos y seguridad para tus empleados y clientes.",
      "Desinfección completa en tan solo 2-4 horas, minimizando el tiempo de inactividad de tu negocio."
    ],
    "proceso": [
      {
        "titulo": "Contacto y presupuesto gratuito",
        "descripcion": "Llámanos o escríbenos. Respondemos en menos de 2 horas en {ciudad} y provincia."
      },
      {
        "titulo": "Evaluación inicial del espacio",
        "descripcion": "Nuestro equipo evalúa la superficie a desinfectar, identificando áreas críticas y el nivel de contaminación para adaptar el tratamiento con ozono."
      },
      {
        "titulo": "Aplicación controlada de ozono",
        "descripcion": "Generamos ozono en el lugar, distribuyéndolo uniformemente para una desinfección completa. Se asegura la seguridad durante todo el proceso con monitores de concentración y protocolos específicos."
      },
      {
        "titulo": "Ventilación y verificación del resultado",
        "descripcion": "Una vez finalizado el tratamiento, se ventila el espacio para eliminar el exceso de ozono. Verificamos la eficacia de la desinfección con pruebas microbiológicas en {ciudad}."
      }
    ],
    "faqs": [
      {
        "pregunta": "¿Cuánto cuesta desinfección para oficinas restaurantes y hoteles en {ciudad}?",
        "respuesta": "El precio varía entre 50€ y 300€ según la superficie, el grado de suciedad y los servicios adicionales. Ofrecemos presupuestos personalizados."
      },
      {
        "pregunta": "¿Cuánto tarda desinfección para oficinas restaurantes y hoteles en {ciudad}?",
        "respuesta": "La duración del servicio oscila entre 1 y 4 horas, dependiendo del tamaño de la instalación y el nivel de contaminación. Trabajamos rápido para minimizar las molestias."
      },
      {
        "pregunta": "¿Qué incluye el servicio en {ciudad}?",
        "respuesta": "Incluye evaluación previa, generación de ozono con equipos profesionales, desinfección completa de superficies y áreas comunes, ventilación final y certificado de desinfección."
      },
      {
        "pregunta": "¿Trabajáis en toda la provincia de {provincia}?",
        "respuesta": "Sí, cubrimos municipios como {ciudad}, [municipio cercano 1], [municipio cercano 2] y otros pueblos de la provincia de {provincia}."
      }
    ]
  }
];
