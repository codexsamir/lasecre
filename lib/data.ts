import { Building2, FileCheck2, Home, Landmark, Scale, ShieldCheck, Sparkles, Users } from "lucide-react";

export type TrustItem = {
  title: string;
  description: string;
  icon: typeof Home;
};

export type FeatureItem = {
  title: string;
  description: string;
  tone: "slate" | "sand" | "light";
};

export type ServiceItem = {
  name: string;
  description: string;
  price: string;
  category: "Ventas" | "Compra" | "Consultoría" | "Alquiler" | "Inversión" | "Legal" | "Gestión" | "Finanzas";
  badge?: string;
};

export type Testimonial = {
  name: string;
  city: string;
  quote: string;
  service: string;
};

export type PropertyType = "Piso" | "Casa" | "Villa" | "Terreno";

export type PropertyItem = {
  slug: string;
  title: string;
  type: PropertyType;
  operation: "Comprar" | "Alquilar";
  price: number;
  location: string;
  bedrooms: number;
  bathrooms: number;
  meters: number;
  featured?: boolean;
  image: string;
  gallery: string[];
  description: string;
  highlights: string[];
  mapQuery: string;
  createdAt: string;
};

export const navigation = [
  { href: "/", label: "Inicio" },
  { href: "/servicios", label: "Propiedades y Servicios" },
  { href: "/#opiniones", label: "Opiniones" },
  { href: "/#contacto", label: "Contacto" }
];

export const trustItems: TrustItem[] = [
  {
    title: "Expertos locales en Martorell",
    description: "Conocemos cada zona, precio y oportunidad del mercado local.",
    icon: Landmark
  },
  {
    title: "Atención personalizada",
    description: "Cada cliente recibe una estrategia hecha a medida, sin procesos fríos.",
    icon: Users
  },
  {
    title: "Discreción y confianza",
    description: "Gestionamos operaciones con confidencialidad y rigor profesional.",
    icon: ShieldCheck
  },
  {
    title: "Altamente recomendados",
    description: "Nuestros clientes nos recomiendan por claridad, cercanía y resultados.",
    icon: Sparkles
  }
];

export const featureItems: FeatureItem[] = [
  {
    title: "Compra con claridad",
    description: "Acompañamiento completo para encontrar la vivienda ideal con seguridad.",
    tone: "light"
  },
  {
    title: "Vende con confianza",
    description: "Valoración estratégica y marketing premium para maximizar tu operación.",
    tone: "sand"
  },
  {
    title: "Soluciones de alquiler",
    description: "Gestión ágil para propietarios e inquilinos con seguimiento continuo.",
    tone: "slate"
  },
  {
    title: "Visión real del mercado",
    description: "Lectura local precisa para decidir con datos y criterio experto.",
    tone: "light"
  }
];

export const serviceItems: ServiceItem[] = [
  {
    name: "Venta de inmuebles",
    description: "Proceso completo de venta con estrategia de posicionamiento.",
    price: "% comisión",
    category: "Ventas",
    badge: "Popular"
  },
  {
    name: "Representación de compra",
    description: "Asesoramiento integral para compradores en cada fase.",
    price: "€—",
    category: "Compra"
  },
  {
    name: "Valoración inmobiliaria",
    description: "Análisis de precio real y potencial de mercado.",
    price: "€150–300",
    category: "Consultoría",
    badge: "Esencial"
  },
  {
    name: "Alquiler de larga estancia",
    description: "Publicación, filtrado y gestión de contratos de alquiler.",
    price: "€—",
    category: "Alquiler"
  },
  {
    name: "Búsqueda de inquilinos",
    description: "Selección de perfiles solventes y compatibles.",
    price: "€—",
    category: "Alquiler"
  },
  {
    name: "Consultoría de inversión",
    description: "Identificación de activos rentables y escenarios de retorno.",
    price: "€—",
    category: "Inversión",
    badge: "Premium"
  },
  {
    name: "Soporte legal",
    description: "Contratos, documentación y revisión jurídica.",
    price: "€—",
    category: "Legal"
  },
  {
    name: "Marketing inmobiliario",
    description: "Presentación visual y difusión estratégica del inmueble.",
    price: "Incluido",
    category: "Ventas"
  },
  {
    name: "Gestión patrimonial",
    description: "Servicios continuos para propietarios e inversores.",
    price: "% fee",
    category: "Gestión"
  },
  {
    name: "Orientación hipotecaria",
    description: "Acompañamiento financiero para decidir con tranquilidad.",
    price: "€—",
    category: "Finanzas",
    badge: "Útil"
  }
];

export const serviceIcons = {
  Ventas: Building2,
  Compra: Home,
  Consultoría: Scale,
  Alquiler: Home,
  Inversión: Landmark,
  Legal: FileCheck2,
  Gestión: Users,
  Finanzas: Landmark
};

export const testimonials: Testimonial[] = [
  { name: "Laura", city: "Martorell", quote: "Trato cercano y muy profesional.", service: "Compra" },
  { name: "Carlos", city: "Barcelona", quote: "Proceso muy claro y transparente.", service: "Venta" },
  { name: "Marta", city: "Martorell", quote: "Me ayudaron en todo momento.", service: "Compra" },
  { name: "Jordi", city: "Abrera", quote: "Gran conocimiento del mercado local.", service: "Valoración" },
  { name: "Anna", city: "Martorell", quote: "Muy atentos y rápidos.", service: "Alquiler" },
  { name: "David", city: "Barcelona", quote: "Servicio excelente.", service: "Venta" },
  { name: "Elena", city: "Martorell", quote: "Muy recomendable.", service: "Compra" },
  { name: "Sergio", city: "Terrassa", quote: "Todo el proceso fue fácil.", service: "Inversión" },
  { name: "Paula", city: "Martorell", quote: "Profesionales y cercanos.", service: "Alquiler" }
];

export const properties: PropertyItem[] = [
  {
    slug: "atico-luminoso-centro-martorell",
    title: "Ático luminoso con terraza en el centro",
    type: "Piso",
    operation: "Comprar",
    price: 329000,
    location: "Centro, Martorell",
    bedrooms: 3,
    bathrooms: 2,
    meters: 118,
    featured: true,
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1400&q=80"
    ],
    description:
      "Ático reformado con luz natural todo el día, distribución abierta y terraza privada orientada al sur. Ideal para familias que buscan tranquilidad sin salir del núcleo urbano.",
    highlights: ["Terraza de 28 m²", "Acabados premium", "A 5 min de la estación"],
    mapQuery: "Martorell Centro",
    createdAt: "2026-03-20"
  },
  {
    slug: "casa-jardin-zona-residencial",
    title: "Casa con jardín en zona residencial",
    type: "Casa",
    operation: "Comprar",
    price: 465000,
    location: "La Sínia, Martorell",
    bedrooms: 4,
    bathrooms: 3,
    meters: 186,
    featured: true,
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1400&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1600563438938-a9a27216b9f1?auto=format&fit=crop&w=1400&q=80"
    ],
    description:
      "Vivienda familiar con jardín consolidado, zona de barbacoa y salón de doble altura. Diseño funcional y gran privacidad en una de las áreas más demandadas.",
    highlights: ["Jardín de 160 m²", "Garaje doble", "Zona tranquila"],
    mapQuery: "La Sínia Martorell",
    createdAt: "2026-03-18"
  },
  {
    slug: "villa-con-vistas-rio-llobregat",
    title: "Villa con vistas al Llobregat",
    type: "Villa",
    operation: "Comprar",
    price: 790000,
    location: "Can Cases, Martorell",
    bedrooms: 5,
    bathrooms: 4,
    meters: 320,
    image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1400&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1613545325268-9265e1609167?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1600607687644-c7f34b5e49de?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1400&q=80"
    ],
    description:
      "Propiedad singular con arquitectura contemporánea, grandes ventanales y zona exterior panorámica. Un activo patrimonial para quien prioriza ubicación y diseño.",
    highlights: ["Piscina desbordante", "Bodega", "Domótica integrada"],
    mapQuery: "Can Cases Martorell",
    createdAt: "2026-02-28"
  },
  {
    slug: "parcela-urbanizable-zona-norte",
    title: "Parcela urbanizable en expansión",
    type: "Terreno",
    operation: "Comprar",
    price: 210000,
    location: "Zona Norte, Martorell",
    bedrooms: 0,
    bathrooms: 0,
    meters: 540,
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1400&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1545259741-2ea3ebf61fa3?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1560534451-85fbc18f4f33?auto=format&fit=crop&w=1400&q=80"
    ],
    description:
      "Suelo urbano con excelente proyección y buena conexión viaria. Opción idónea para promotores o particulares que buscan construir en zona en crecimiento.",
    highlights: ["540 m²", "Buena orientación", "Alta proyección"],
    mapQuery: "Martorell zona norte",
    createdAt: "2026-02-10"
  },
  {
    slug: "piso-amueblado-cerca-estacion",
    title: "Piso amueblado junto a estación",
    type: "Piso",
    operation: "Alquilar",
    price: 1250,
    location: "Pont del Diable, Martorell",
    bedrooms: 2,
    bathrooms: 1,
    meters: 76,
    image: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=1400&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1567767292278-a4f21aa2d36e?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1560185009-5bf9f2849488?auto=format&fit=crop&w=1400&q=80"
    ],
    description:
      "Vivienda lista para entrar, totalmente equipada y con excelente comunicación. Perfecta para profesionales que buscan confort y ubicación estratégica.",
    highlights: ["Amueblado", "A 2 min del transporte", "Comunidad tranquila"],
    mapQuery: "Pont del Diable Martorell",
    createdAt: "2026-03-15"
  },
  {
    slug: "casa-patio-familiar-martorell",
    title: "Casa con patio para familia",
    type: "Casa",
    operation: "Alquilar",
    price: 1800,
    location: "Buenos Aires, Martorell",
    bedrooms: 4,
    bathrooms: 2,
    meters: 142,
    image: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1400&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&w=1400&q=80"
    ],
    description:
      "Casa amplia con patio interior, cocina renovada y espacios flexibles para teletrabajo. Ideal para familias que valoran amplitud y vida de barrio.",
    highlights: ["Patio privado", "4 dormitorios", "Zona escolar cercana"],
    mapQuery: "Buenos Aires Martorell",
    createdAt: "2026-03-10"
  },
  {
    slug: "villa-moderna-urbanizacion-privada",
    title: "Villa moderna en urbanización privada",
    type: "Villa",
    operation: "Alquilar",
    price: 3400,
    location: "Can Bros, Martorell",
    bedrooms: 5,
    bathrooms: 4,
    meters: 280,
    image: "https://images.unsplash.com/photo-1613553507747-5f8d62ad5904?auto=format&fit=crop&w=1400&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1613553507747-5f8d62ad5904?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1600566752227-8f3b302bf2b1?auto=format&fit=crop&w=1400&q=80"
    ],
    description:
      "Villa de alto nivel con jardín perimetral y control de accesos. Una opción exclusiva para clientes que buscan privacidad y acabados de primera línea.",
    highlights: ["Urbanización privada", "Piscina", "Seguridad"],
    mapQuery: "Can Bros Martorell",
    createdAt: "2026-03-05"
  },
  {
    slug: "terreno-industrial-estrategico",
    title: "Terreno estratégico para uso mixto",
    type: "Terreno",
    operation: "Comprar",
    price: 285000,
    location: "Polígono La Torre, Martorell",
    bedrooms: 0,
    bathrooms: 0,
    meters: 900,
    image: "https://images.unsplash.com/photo-1473445361085-b9a07f55608b?auto=format&fit=crop&w=1400&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1473445361085-b9a07f55608b?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1473773508845-188df298d2d1?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=1400&q=80"
    ],
    description:
      "Terreno con acceso rápido a vías principales y gran versatilidad de uso. Ideal para proyecto de inversión con horizonte de rentabilidad.",
    highlights: ["900 m²", "Excelente acceso", "Ideal inversión"],
    mapQuery: "Polígono La Torre Martorell",
    createdAt: "2026-02-25"
  }
];

export const categories = ["Todos", "Ventas", "Compra", "Consultoría", "Alquiler", "Inversión", "Legal", "Gestión", "Finanzas"] as const;
