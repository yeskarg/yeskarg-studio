import { Service, PortfolioItem, Testimonial } from "./types";

export const SERVICES_DATA: Service[] = [
  {
    id: "web",
    title: "Diseño y Desarrollo Web",
    shortDesc: "Sitios web interactivos de alto rendimiento, diseñados a medida con velocidades de carga ultrarrápidas y una experiencia de usuario memorable.",
    fullDesc: "Creamos portales vanguardistas con diseños personalizados que capturan de inmediato la esencia de tu marca. Priorizamos la conversión de tus visitas en clientes, utilizando frameworks de última generación para asegurar que tu sitio cargue en menos de un segundo.",
    iconName: "Globe",
    badge: "Más Solicitado",
    features: [
      "Diseño UX/UI 100% exclusivo y adaptado a tu marca",
      "Optimización SEO técnica para posicionar en Google",
      "Animaciones de alto impacto y transiciones fluidas",
      "Velocidad de carga extrema (puntuación >95 en Lighthouse)",
      "Panel autodominable de fácil administración"
    ],
    techStack: ["React", "HTML5/CSS3", "Tailwind CSS", "Framer Motion", "Vite"],
    resultsStat: "2.4x",
    resultsLabel: "Incremento promedio en tasa de conversión"
  },
  {
    id: "ecommerce",
    title: "Creación de Tiendas Online",
    shortDesc: "Plataformas de e-commerce robustas, optimizadas y escalables con pasarelas de pago locales e internacionales.",
    fullDesc: "Desarrollamos tiendas online seguras y optimizadas para móviles. Implementamos flujos de compra súper intuitivos que reducen al mínimo el abandono de carritos, junto con integraciones automáticas para logística de envíos y control de inventario.",
    iconName: "ShoppingCart",
    badge: "Excelente Retorno",
    features: [
      "Soporte multilenguaje, multidivisa y pasarelas de pago",
      "Optimización de checkout de un solo paso",
      "Sistemas automáticos de cupones, ofertas y cross-selling",
      "Conexión con CRM y herramientas de email marketing",
      "Analíticas en vivo de ventas y carritos abandonados"
    ],
    techStack: ["Shopify API", "Stripe Integration", "WooCommerce", "Next.js", "Tailwind"],
    resultsStat: "+45%",
    resultsLabel: "Aumento en ventas promedio el primer trimestre"
  },
  {
    id: "video",
    title: "Edición Profesional de Videos",
    shortDesc: "Contenido audiovisual dinámico diseñado para retener la atención, contar historias memorables y volverse viral.",
    fullDesc: "Editamos contenido cinematográfico de alta calidad para fines comerciales, redes sociales, cursos online o lanzamientos corporativos. Unimos diseño sonoro, corrección de color avanzada y efectos visuales de alta gama para capturar la atención en los primeros 3 segundos.",
    iconName: "Video",
    badge: "Tendencia",
    features: [
      "Ritmo dinámico con cortes milimétricos y hooks iniciales",
      "Diseño de sonido inmersivo y música licenciada sin copyright",
      "Edición de color profesional (LUTS de cine)",
      "Efectos visuales modernos, transiciones fluidas y animaciones 3D",
      "Adaptación del formato para redes principales (9:16, 16:9)"
    ],
    techStack: ["Premiere Pro", "After Effects", "DaVinci Resolve", "Blender SFX"],
    resultsStat: "70%",
    resultsLabel: "Mayor retención de audiencia en el contenido"
  },
  {
    id: "foto",
    title: "Edición Profesional de Fotos",
    shortDesc: "Retoque avanzado, corrección de color y fotocomposiciones premium que elevan el valor percibido de tus productos.",
    fullDesc: "Transformamos imágenes crudas en piezas de arte comercial altamente profesionales. Es ideal para catálogos, banners de tiendas virtuales, fotografías corporativas y retratos ejecutivos con un estándar internacional.",
    iconName: "Camera",
    features: [
      "Retoque de piel, iluminación digital y limpieza de imperfecciones",
      "Fotomontajes ultra realistas para productos y prototipos",
      "Corrección cromática de alta precisión para coincidencia de color de producto",
      "Banners publicitarios listos para anuncios del más alto nivel",
      "Optimización de compresión y formatos modernos (WebP, AVIF) para carga rápida"
    ],
    techStack: ["Photoshop CC", "Lightroom", "Capture One", "Generative Fill"],
    resultsStat: "3.5x",
    resultsLabel: "Aumento en engagement de imágenes publicitarias"
  },
  {
    id: "redes",
    title: "Diseño y Estrategia para Redes",
    shortDesc: "Diseño gráfico de impacto para publicaciones y anuncios digitales que despiertan el deseo de compra.",
    fullDesc: "Creamos identidades visuales digitales atractivas, feeds armonizados y artes publicitarios listos para campañas de conversión directa en Facebook Ads, Google y TikTok Ads. Olvídate de los diseños genéricos; creamos piezas de autoría propia.",
    iconName: "Instagram",
    features: [
      "Estrategia de marca visual mensual unificada",
      "Diseño de carruseles de alta interacción y reels llamativos",
      "Anuncios digitales (Creatives) optimizados para clics (CTR alto)",
      "Kit de marca digital (Tipografías, paletas y assets)",
      "Plantillas premium editables para autonomía futura"
    ],
    techStack: ["Figma", "Illustrator", "Photoshop", "Ad Analytics"],
    resultsStat: "+180%",
    resultsLabel: "Mejora en engagement en canales sociales"
  }
];

export const PORTFOLIO_DATA: PortfolioItem[] = [
  {
    id: "p1",
    title: "SaaS Lumina Platform",
    subtitle: "Página web de Software Financiero",
    category: "web",
    image: "https://picsum.photos/seed/saas-web/800/600",
    metric: "+230% Leads",
    description: "Una plataforma web interactiva con calculadora interactiva de retornos, panel de usuario simulado y transiciones fluidas para una startup de tecnofinanzas.",
    features: ["Onboarding dinámico", "Interactividad fluida", "Integración Hubspot CRM", "Carga en 0.4s"],
    techUsed: ["React", "Tailwind CSS", "Framer Motion", "Vite"],
    duration: "4 semanas"
  },
  {
    id: "p2",
    title: "E-Commerce Elevate Shoes",
    subtitle: "Tienda online de calzado premium",
    category: "ecommerce",
    image: "https://picsum.photos/seed/shoes-shop/800/600",
    metric: "$60K+ Ventas",
    description: "Tienda virtual interactiva con selector de tallas animado, carrito lateral flotante de alto rendimiento y pasarela internacional automatizada.",
    features: ["One-click checkout", "Dashboard de stock inteligente", "Búsqueda predictiva", "E-mail de carrito abandonado"],
    techUsed: ["Shopify Custom", "Liquid", "React", "TailwindCSS"],
    duration: "5 semanas"
  },
  {
    id: "p3",
    title: "Comercial Cine 'NextGen'",
    subtitle: "Publicidad Audiovisual de Relojes",
    category: "video",
    image: "https://picsum.photos/seed/watch-video/800/600",
    metric: "4.8M Vistas",
    description: "Edición cinemática y comercial con corrección de color profunda, efectos de iluminación artificiales y envolvente de sonido premium.",
    features: ["Color grading avanzado", "Sound design atmosférico", "Intros/Outros cinemáticas", "Formato optimizado social ADS"],
    techUsed: ["Premiere Pro", "After Effects", "DaVinci Resolve"],
    duration: "10 días"
  },
  {
    id: "p4",
    title: "Anuncio Promocional 'Runners'",
    subtitle: "Campaña publicitaria de Redes Sociales",
    category: "redes",
    image: "https://picsum.photos/seed/runners-agency/800/600",
    metric: "4.2% CTR Ads",
    description: "Creación de un set de piezas promocionales animadas y estructuradas con llamados a la acción precisos para conversión en Facebook & Instagram Ads.",
    features: ["Llamados de atención potentes", "Paleta de colores optimizada", "Formatos Carrusel/Reel", "Pruebas A/B visuales"],
    techUsed: ["Photoshop", "After Effects", "Figma Design"],
    duration: "5 días"
  },
  {
    id: "p5",
    title: "Plataforma de EdTech Veritas",
    subtitle: "Plataforma de capacitación corporativa",
    category: "web",
    image: "https://picsum.photos/seed/edtech-web/800/600",
    metric: "+8,000 Alumnos",
    description: "LMS o portal educativo interactivo, sumamente liviano enfocado en accesibilidad móvil, lecciones dinámicas y generación automatizada de diplomas.",
    features: ["Certificados automáticos", "Video streaming integrado", "Seguimiento de progreso", "Dashboard administrativo"],
    techUsed: ["Next.js", "Express API", "Tailwind CSS", "PDFGen API"],
    duration: "6 semanas"
  },
  {
    id: "p6",
    title: "Video Vertical 'Fórmulas Virales'",
    subtitle: "Retención de Shorts/Reels para Creador",
    category: "video",
    image: "https://picsum.photos/seed/short-video/800/600",
    metric: "+75% Retención",
    description: "Edición dinámica con subtitulado inteligente y dinámico, efectos de sonido onomatopéyicos y memes/clips contextualizadores para maximizar engagement.",
    features: ["Transmisiones veloces", "Efectos sonoros sutiles", "Grafismos animados", "Subtítulos coloridos tácticos"],
    techUsed: ["After Effects", "Premiere", "AI Voice Enhance"],
    duration: "3 días"
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: "t1",
    name: "Alejandro Mendoza",
    role: "Fundador",
    company: "Lumina Fintech",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80",
    text: "Trabajar con Yeskarg Studio transformó totalmente nuestra marca. La nueva web no solo es increíblemente bonita, sino que logramos duplicar los contactos calificados en el primer mes de lanzamiento.",
    rating: 5,
    highlightStat: "+230%",
    highlightLabel: "Incremento de leads"
  },
  {
    id: "t2",
    name: "Gabriela Rosas",
    role: "Directora de Operaciones",
    company: "Elevate Footwear",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80",
    text: "La tienda online funciona como un reloj de precisión suizo. Nuestros clientes elogian la simpleza de comprar en móviles. Además, las integraciones自動 con nuestra paquetería nos ahorran horas diarias.",
    rating: 5,
    highlightStat: "+45%",
    highlightLabel: "Aumento de conversión ecommerce"
  },
  {
    id: "t3",
    name: "Sebastián Beltrán",
    role: "Creador de Contenido & Coach",
    company: "SebaFit Academy",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80",
    text: "El equipo de Yeskarg Studio entiende el ritmo de las redes como nadie. La edición de mis videos de YouTube y Reels pasó al siguiente nivel, logrando picos de retención que nunca antes había visto.",
    rating: 5,
    highlightStat: "12M+",
    highlightLabel: "Impresiones de video orgánicas"
  }
];
