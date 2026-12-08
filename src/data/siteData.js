/**
 * ============================================================================
 * ÚNICA FUENTE DE VERDAD — PLANTILLA 3: ESTILO MAINLINE (WHITE-LABEL)
 * ============================================================================
 * Si vienes de Python/Django, este archivo cumple el rol del diccionario
 * `context` de tu vista principal: concentra el 100 % de los textos, precios,
 * imágenes, enlaces a WhatsApp y redes del negocio.
 *
 * Para clonar esta plantilla para un nuevo cliente (estudio, agencia, consultora,
 * arquitectura, tecnología o servicio B2B):
 * 1. Edita solo este archivo (`siteData.js`).
 * 2. Ajusta `--brand-tint` y `--brand-primary` en `src/styles/global.css`.
 * 3. Reemplaza las fotos si el cliente tiene material propio.
 */

export const siteData = {
  // 1. SEO y OpenGraph (lo que muestra WhatsApp, LinkedIn y Google al compartir)
  seo: {
    title: 'Norte Studio | Diseño Web, Branding y Estrategia Digital en Santiago',
    description:
      'Estudio independiente de diseño web, identidad visual y sistemas digitales en Providencia. Sitios rápidos, branding sólido y acompañamiento directo para empresas en Chile.',
    ogImage:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&h=630&q=80',
    siteUrl: 'https://nortestudio.cl',
  },

  // 2. Identidad del negocio y canales de contacto
  business: {
    name: 'Norte Studio',
    // Palabra corta usada para la marca de agua gigante al pie del sitio (estilo Mainline)
    shortWordmark: 'norte studio',
    category: 'Estudio Digital y Branding',
    slogan: 'Diseñamos marcas y sitios web rápidos que convierten visitas en clientes.',
    // Formato chileno internacional sin "+" ni espacios: 56 + 9 + 8 dígitos
    whatsapp: '56962451830',
    email: 'hola@nortestudio.cl',
    location: 'Providencia, Santiago · Chile',
    hours: 'Lunes a viernes, 09:00 a 18:30 hrs',
    defaultWhatsappText:
      '¡Hola Norte Studio! Vi su sitio web y me gustaría cotizar un proyecto para mi negocio.',
    // Deja en null cualquier red social que el cliente no utilice
    socials: {
      instagram: 'https://instagram.com/nortestudio.cl',
      linkedin: 'https://linkedin.com/company/nortestudio-cl',
      tiktok: null,
      x: 'https://x.com/nortestudiocl',
    },
  },

  // 3. Portada asimétrica estilo Mainline (Titular + 4 pilares + Imagen panorámica)
  hero: {
    title: 'Diseño web y marca para empresas que crecen en serio',
    subtitle:
      'Construimos sitios ultra rápidos, identidades visuales claras y sistemas digitales a medida en semanas, sin agencias lentas ni costos ocultos.',
    primaryCta: 'Cotizar por WhatsApp',
    secondaryCta: 'Ver planes y alcances',
    whatsappText:
      'Hola Norte Studio, quiero conversar sobre un proyecto web o de branding para mi empresa.',
    // 4 pilares a la derecha separados por línea punteada (`icon`: "compass" | "layers" | "zap" | "chart")
    pillars: [
      {
        icon: 'compass',
        title: 'Estrategia antes que pixeles',
        description: 'Alineamos tu propuesta de valor y arquitectura comercial antes de diseñar.',
      },
      {
        icon: 'layers',
        title: 'Sistemas reutilizables',
        description: 'Componentes modulares y guías claras para que tu marca escale sin fricción.',
      },
      {
        icon: 'zap',
        title: 'Velocidad real de carga',
        description: 'Sitios estáticos optimizados para SEO local y teléfonos con conexión móvil.',
      },
      {
        icon: 'chart',
        title: 'Enfoque en conversión',
        description: 'Cada sección guía al visitante a cotizar por WhatsApp o agendar reunión.',
      },
    ],
    image:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&h=840&q=80',
    imageAlt:
      'Interior arquitectónico minimalista del estudio creativo Norte Studio en Providencia',
  },

  // 4. Franja de marcas/industrias (reemplaza los 9 SVG rígidos de Mainline por texto editable)
  clients: {
    title: 'Acompañamos a marcas modernas y pymes ambiciosas.',
    subtitle: 'Desde startups en etapa inicial hasta empresas consolidadas en todo Chile.',
    items: [
      'Kordillera Labs',
      'Vértice Arquitectura',
      'Alba Cosmética',
      'Andes Logística',
      'Clínica Meridiano',
      'Tierra Alta Café',
      'Bóveda Legal',
      'NubeContable',
    ],
  },

  // 5. Tarjeta unificada de 3 columnas estilo Mainline (`Features`)
  featured: {
    eyebrow: 'MEDIR DOS VECES. LANZAR RÁPIDO.',
    title: 'Hecho para equipos y marcas que valoran el detalle',
    subtitle:
      'Trabajamos con ciclos semanales concretos, entregas visibles desde el día cinco y foco obsesivo en claridad visual y resultados medibles.',
    items: [
      {
        tag: 'Diseño Web & UX',
        title: 'Sitios de alto impacto y carga instantánea',
        image:
          'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=800&h=600&q=80',
        imageAlt: 'Sistema de componentes digitales y diseño de interfaz en pantalla de estudio',
        whatsappText:
          'Hola Norte Studio, me interesa cotizar un sitio web de alto impacto para mi negocio.',
      },
      {
        tag: 'Identidad Visual',
        title: 'Branding sólido que diferencia tu negocio',
        image:
          'https://images.unsplash.com/photo-1497215842964-222b430dc094?auto=format&fit=crop&w=800&h=600&q=80',
        imageAlt: 'Escritorio luminoso de dirección creativa y branding con vista a la ciudad',
        whatsappText:
          'Hola Norte Studio, quiero consultar por rediseño de marca e identidad visual.',
      },
      {
        tag: 'Optimización & SEO',
        title: 'Analítica clara para convertir más visitas',
        image:
          'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&h=600&q=80',
        imageAlt: 'Panel de métricas de rendimiento digital y crecimiento en computador portátil',
        whatsappText:
          'Hola Norte Studio, necesito mejorar la conversión y posicionamiento de mi sitio actual.',
      },
    ],
  },

  // 6. Grilla asimétrica 2+3 con líneas punteadas estilo Mainline (`ResourceAllocation`)
  capabilities: {
    title: 'Ordena tu presencia digital y ejecuta sin enredos',
    // Fila superior (2 bloques amplios)
    topItems: [
      {
        title: 'Entregables claros desde el primer día.',
        description:
          'Definimos mapa del sitio, textos clave y prototipo navegable antes de escribir la primera línea de código.',
        metrics: [
          { label: 'Diagnóstico y mapa', status: 'Semana 1' },
          { label: 'Diseño UI + identidad', status: 'Semana 2' },
          { label: 'Desarrollo y QA móvil', status: 'Semana 3' },
        ],
      },
      {
        title: 'Simplifica tu operación digital.',
        description:
          'Reemplaza sitios lentos, plantillas rotas y mantenciones caras por arquitectura moderna sin servidor.',
        tags: [
          'Astro + Tailwind',
          'Cloudflare Pages',
          'WhatsApp API',
          'Google Analytics',
          'SEO Técnico',
          'OpenGraph Pro',
          'Dominio .cl',
          'Factura Electrónica',
        ],
      },
    ],
    // Fila inferior (3 bloques compactos)
    bottomItems: [
      {
        badge: '01 / Velocidad',
        title: 'Sin tiempos muertos.',
        description:
          'Publicamos tu primera versión funcional en 2 a 3 semanas con revisiones ágiles por WhatsApp y videollamada.',
        highlight: '95+ en Lighthouse móvil',
      },
      {
        badge: '02 / Autonomía',
        title: 'Tu sitio es 100% tuyo.',
        description:
          'Entregamos el repositorio ordenado, sin amarres mensuales obligatorios ni licencias ocultas por plantilla.',
        highlight: 'Código limpio y documentado',
      },
      {
        badge: '03 / Soporte real',
        title: 'Hablamos directo contigo.',
        description:
          'Sin ejecutivos intermediarios: conversas directamente con quienes diseñan y programan tu proyecto en Chile.',
        highlight: 'Respuesta en horario hábil',
      },
    ],
  },

  // 7. Testimonios editoriales con fotografía (`Testimonials`)
  testimonialsSection: {
    title: 'La confianza de quienes construyen marcas reales',
    subtitle:
      'Trabajamos como socios creativos de fundadores y gerentes que necesitan resultados concretos y estética impecable.',
    ctaLabel: 'Conversemos tu proyecto',
  },

  testimonials: [
    {
      quote:
        'Pasamos de tener un sitio desactualizado a una página que nuestros clientes comentan en cada reunión. Las cotizaciones por WhatsApp se duplicaron el primer mes.',
      author: 'Valentina Paredes',
      role: 'Socia Fundadora',
      company: 'Vértice Arquitectura · Vitacura',
      image:
        'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&crop=faces,top&w=600&h=520&q=80',
      imageAlt: 'Retrato de Valentina Paredes, Socia Fundadora de Vértice Arquitectura',
    },
    {
      quote:
        'Lo que más valoré fue el orden: cada semana vimos avances reales, el sitio vuela en celular y hoy nuestro equipo puede actualizar textos sin depender de nadie.',
      author: 'Sebastián Lagos',
      role: 'Director Comercial',
      company: 'Andes Logística · Las Condes',
      image:
        'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&crop=faces,top&w=600&h=520&q=80',
      imageAlt: 'Retrato de Sebastián Lagos, Director Comercial de Andes Logística',
    },
    {
      quote:
        'Entendieron el tono de nuestra marca en una sola llamada. El rediseño visual nos permitió subir nuestro ticket promedio y postular a clientes corporativos.',
      author: 'Antonia Echeverría',
      role: 'Directora de Marca',
      company: 'Alba Cosmética · Providencia',
      image:
        'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&crop=faces,top&w=600&h=520&q=80',
      imageAlt: 'Retrato de Antonia Echeverría, Directora de Marca de Alba Cosmética',
    },
  ],

  // 8. Planes y precios (3 columnas con switch opcional Proyecto único / Fee mensual)
  pricing: {
    title: 'Planes claros, sin letra chica',
    subtitle:
      'Elige un paquete cerrado por proyecto o un acompañamiento mensual continuo. Todos los valores son referenciales y emitimos factura electrónica.',
    ctaLabel: 'Cotizar por WhatsApp',
    toggle: {
      enabled: true,
      primaryLabel: 'Proyecto único',
      altLabel: 'Fee mensual',
    },
    plans: [
      {
        id: 'landing-esencial',
        name: 'Landing Esencial',
        primaryPrice: '$390.000',
        primaryPeriod: 'pago único + IVA',
        altPrice: '$120.000',
        altPeriod: 'al mes · mín. 4 meses',
        description: 'Ideal para lanzar rápido un servicio o emprendimiento con presencia profesional.',
        highlighted: false,
        features: [
          'Sitio One-Page mobile-first a medida',
          'SEO técnico y vista previa OpenGraph',
          'Integración directa a WhatsApp y redes',
          'Despliegue gratuito en Cloudflare Pages',
        ],
        whatsappText:
          'Hola Norte Studio, me interesa cotizar el plan Landing Esencial.',
      },
      {
        id: 'marca-y-web',
        name: 'Estudio Growth',
        primaryPrice: '$790.000',
        primaryPeriod: 'pago único + IVA',
        altPrice: '$240.000',
        altPeriod: 'al mes · soporte continuo',
        description: 'Nuestro paquete más elegido para pymes B2B y marcas en crecimiento.',
        highlighted: true,
        badge: 'Recomendado',
        features: [
          'Todo lo del plan Landing Esencial',
          'Sistema de identidad visual y paleta',
          'Hasta 4 secciones o páginas clave a medida',
          'Redacción orientada a conversión comercial',
          'Modo claro/oscuro y analítica instalada',
          'Capacitación grabada para autogestión',
        ],
        whatsappText:
          'Hola Norte Studio, quiero cotizar el plan recomendado Estudio Growth.',
      },
      {
        id: 'empresa-medida',
        name: 'A Medida / B2B',
        primaryPrice: 'Desde $1.390.000',
        primaryPeriod: 'según alcance + IVA',
        altPrice: '$420.000',
        altPeriod: 'al mes · equipo dedicado',
        description: 'Para empresas con múltiples líneas de servicio o requerimientos específicos.',
        highlighted: false,
        features: [
          'Arquitectura multipágina e integraciones',
          'Branding completo y manual de marca',
          'Catálogos avanzados o portafolios',
          'Optimización mensual de campañas y SEO',
          'Soporte prioritario y SLA acordado',
        ],
        whatsappText:
          'Hola Norte Studio, necesitamos cotizar un proyecto A Medida / B2B para nuestra empresa.',
      },
    ],
  },

  // 9. Preguntas frecuentes categorizadas (estilo Mainline 2 columnas, 0 JS)
  faqSection: {
    title: '¿Tienes dudas?',
    subtitle: 'Si no encuentras lo que buscas aquí, escríbenos directo por WhatsApp y te respondemos hoy.',
    contactLinkLabel: 'escríbenos por WhatsApp',
  },

  faqCategories: [
    {
      title: 'Proceso y plazos',
      questions: [
        {
          question: '¿Cuánto demora diseñar y publicar un sitio web completo?',
          answer:
            'Una Landing Esencial suele estar lista y publicada en 10 a 14 días corridos desde que recibimos tu información inicial. Los proyectos Estudio Growth con identidad visual toman entre 3 y 4 semanas con entregas parciales cada viernes.',
        },
        {
          question: '¿Qué necesito tener listo antes de empezar?',
          answer:
            'No necesitas llegar con todo redactado. Basta con contarnos qué vendes, quién es tu cliente ideal y algunos referentes que te gusten; nosotros te guiamos en la estructura, textos clave y selección de imágenes.',
        },
      ],
    },
    {
      title: 'Pagos, dominio y soporte',
      questions: [
        {
          question: '¿Cómo se pagan los proyectos y entregan factura?',
          answer:
            'Trabajamos con 50% al inicio para reservar cupo y 50% contra entrega y publicación final, vía transferencia electrónica o tarjeta. Emitimos factura electrónica afecta o exenta según el servicio.',
        },
        {
          question: '¿Debo pagar un servidor caro todos los meses?',
          answer:
            'No. Al construir sobre arquitectura estática moderna (Astro) desplegada en Cloudflare Pages, el alojamiento base tiene costo $0 mensual con certificado SSL incluido. Solo renuevas tu dominio .cl una vez al año en NIC Chile.',
        },
      ],
    },
  ],

  // 10. Bloque de cierre en Footer (estilo Mainline)
  footerCta: {
    title: 'Lleva la imagen de tu negocio al siguiente nivel',
    subtitle:
      'Cuéntanos brevemente tu proyecto por WhatsApp y recibe una propuesta clara en menos de 24 horas hábiles.',
    buttonText: 'Cotizar mi proyecto por WhatsApp',
    whatsappText:
      '¡Hola Norte Studio! Quiero recibir una propuesta para renovar la web/marca de mi negocio.',
  },
};
