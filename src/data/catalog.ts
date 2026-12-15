import logoMk from "../assets/images/logo-mk.jpg";
import chulengosMk from "../assets/images/chulengos-mk.jpg";
import parrillaCerrada from "../assets/images/parrilla-guillotina-cerrada.jpg";
import parrillaAbierta from "../assets/images/parrilla-guillotina-abierta.jpg";
import trailerFrente from "../assets/images/trailer-frente.jpg";
import trailerLateral from "../assets/images/trailer-lateral.jpg";
import portonTaller from "../assets/images/porton-taller.jpg";
import portonInstalado from "../assets/images/porton-instalado.jpg";
import cestosTanda1 from "../assets/images/cestos-tanda-1.jpg";
import cestosTanda2 from "../assets/images/cestos-tanda-2.jpg";
import cilindroTaller1 from "../assets/images/cilindro-taller-1.jpg";
import cilindroTaller2 from "../assets/images/cilindro-taller-2.jpg";
import aroGiratorio from "../assets/images/aro-giratorio-chasis.jpg";

export type CategoryKey =
  | "todos"
  | "parrillas"
  | "trailers"
  | "portones"
  | "serie";

export interface ProductWork {
  id: string;
  category: Exclude<CategoryKey, "todos">;
  categoryLabel: string;
  title: string;
  badge: string;
  description: string;
  specs: string[];
  image: string;
  secondaryImage?: string;
  secondaryLabel?: string;
  whatsappTopic: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  title: string;
  subtitle: string;
  category: Exclude<CategoryKey, "todos">;
}

export interface ServicePillar {
  id: string;
  title: string;
  description: string;
  highlights: string[];
}

export const BRAND_IMAGES = {
  logo: logoMk,
  hero: chulengosMk,
};

export const CATEGORY_FILTERS: { key: CategoryKey; label: string }[] = [
  { key: "todos", label: "Todos los trabajos" },
  { key: "parrillas", label: "Parrillas y Chulengos" },
  { key: "trailers", label: "Tráilers y Agro" },
  { key: "portones", label: "Portones y Herrería" },
  { key: "serie", label: "Trabajos en Serie" },
];

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: "agro",
    title: "Agro y Mantenimiento de Tambos",
    description:
      "Soluciones resistentes para el trabajo diario en el campo, estructuras metálicas y reparación de equipos.",
    highlights: [
      "Mantenimiento integral de tambos",
      "Chasis, platos giratorios y refuerzos",
      "Tráilers playos a pedido",
    ],
  },
  {
    id: "ciudad",
    title: "Herrería y Parrillas a Medida",
    description:
      "Diseño, fabricación e instalación con terminación cuidada para viviendas, quinchos y frentes.",
    highlights: [
      "Frentes y tapas guillotina para parrillas",
      "Chulengos MK completos con fogonero",
      "Portones artesanales y cerramientos",
    ],
  },
  {
    id: "serie",
    title: "Fabricación por Encargo y en Cantidad",
    description:
      "Producción uniforme con rolado de chapa y soldadura reforzada para espacios públicos, comercios o empresas.",
    highlights: [
      "Cestos reforzados por unidad o tanda",
      "Cilindros y piezas roladas a medida",
      "Presupuestos sin cargo en la zona",
    ],
  },
];

export const PRODUCTS: ProductWork[] = [
  {
    id: "chulengos-mk",
    category: "parrillas",
    categoryLabel: "Parrillas y Chulengos",
    title: "Chulengos MK",
    badge: "Fabricación propia",
    description:
      "Chulengo de tambor reforzado pensado para durar y disfrutar al aire libre, listo para usar desde el primer fuego.",
    specs: [
      "Tambor con tapa y chimenea",
      "Fogonero lateral con porta carne integrado",
      "Mesa frontal de madera y estante inferior",
      "Grasera incluida",
    ],
    image: chulengosMk,
    whatsappTopic: "un Chulengo MK",
  },
  {
    id: "parrilla-guillotina",
    category: "parrillas",
    categoryLabel: "Parrillas y Chulengos",
    title: "Frente y Tapa de Parrilla Guillotina",
    badge: "Hecho e instalado",
    description:
      "Sistema deslizable vertical liviano fabricado a medida e instalado en tu quincho, con detalle calado MK. También hacemos herrajes y fogoneros.",
    specs: [
      "Sistema guillotina suave y liviano",
      "Chapa negra reforzada",
      "Fabricación e instalación a medida",
      "Opción de tapas, herrajes y fogoneros",
    ],
    image: parrillaCerrada,
    secondaryImage: parrillaAbierta,
    secondaryLabel: "Ver tapa abierta",
    whatsappTopic: "un frente y tapa de parrilla tipo guillotina",
  },
  {
    id: "trailer-playo",
    category: "trailers",
    categoryLabel: "Tráilers y Agro",
    title: "Tráiler Playo de Un Eje",
    badge: "Por encargo",
    description:
      "Tráiler playo robusto para traslado de carga, herramientas o uso rural, armado según la medida y necesidad de cada cliente.",
    specs: [
      "Piso en chapa semilla de melón antideslizante",
      "Guardabarros reforzados",
      "Ganchos de amarre perimetrales",
      "Lanza en V estructural",
    ],
    image: trailerLateral,
    secondaryImage: trailerFrente,
    secondaryLabel: "Ver frente y lanza",
    whatsappTopic: "un tráiler playo de un eje",
  },
  {
    id: "porton-medida",
    category: "portones",
    categoryLabel: "Portones y Herrería",
    title: "Portón de Dos Hojas a Medida",
    badge: "Herrería artesanal",
    description:
      "Frentes y cerramientos con detalles de herrería artesanal y malla desplegada, combinando seguridad, estética y durabilidad.",
    specs: [
      "Dos hojas reforzadas a medida",
      "Malla desplegada de alta resistencia",
      "Detalles de herrería artesanal",
      "Ideal para frentes y cerramientos",
    ],
    image: portonInstalado,
    secondaryImage: portonTaller,
    secondaryLabel: "Ver fabricación",
    whatsappTopic: "un portón o cerramiento a medida",
  },
  {
    id: "cestos-reforzados",
    category: "serie",
    categoryLabel: "Trabajos en Serie",
    title: "Cestos Reforzados en Cantidad",
    badge: "Tandas y encargos",
    description:
      "Cestos metálicos de chapa rolada preparados para uso intensivo en plazas, veredas y espacios públicos, por unidad o en serie.",
    specs: [
      "Chapa rolada con refuerzo superior e inferior",
      "Base firme para amurar o apoyar",
      "Pintura protectora de alta duración",
      "Entregas individuales o por tanda",
    ],
    image: cestosTanda1,
    secondaryImage: cilindroTaller1,
    secondaryLabel: "Ver rolado en taller",
    whatsappTopic: "cestos reforzados (por unidad o cantidad)",
  },
  {
    id: "agro-chasis",
    category: "trailers",
    categoryLabel: "Tráilers y Agro",
    title: "Chasis, Aros Giratorios y Agro",
    badge: "Agro y tambos",
    description:
      "Montaje de platos giratorios, reparación de acoplados rurales, refuerzos estructurales y mantenimiento general para el sector agropecuario.",
    specs: [
      "Instalación de aro / plato giratorio",
      "Refuerzos y soldadura en chasis agrícolas",
      "Mantenimiento de tambos",
      "Atención en Mayor Buratovich y la zona",
    ],
    image: aroGiratorio,
    whatsappTopic: "un trabajo metalúrgico para el agro o tambo",
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "gal-chulengos",
    src: chulengosMk,
    title: "Chulengos MK terminados",
    subtitle: "Con fogonero lateral, chimenea, mesa de madera y estante inferior",
    category: "parrillas",
  },
  {
    id: "gal-parrilla-cerrada",
    src: parrillaCerrada,
    title: "Frente de parrilla guillotina (cerrado)",
    subtitle: "Chapa negra reforzada con emblema MK calado",
    category: "parrillas",
  },
  {
    id: "gal-parrilla-abierta",
    src: parrillaAbierta,
    title: "Frente de parrilla guillotina (abierto)",
    subtitle: "Deslizamiento vertical liviano hecho e instalado a medida",
    category: "parrillas",
  },
  {
    id: "gal-trailer-lateral",
    src: trailerLateral,
    title: "Tráiler playo de un eje — vista lateral",
    subtitle: "Chapa semilla de melón, guardabarros y ganchos de amarre",
    category: "trailers",
  },
  {
    id: "gal-trailer-frente",
    src: trailerFrente,
    title: "Tráiler playo — vista frontal y lanza",
    subtitle: "Estructura reforzada lista para enganche",
    category: "trailers",
  },
  {
    id: "gal-aro-giratorio",
    src: aroGiratorio,
    title: "Montaje de aro giratorio en chasis",
    subtitle: "Trabajos de herrería y metalurgia para el agro",
    category: "trailers",
  },
  {
    id: "gal-porton-instalado",
    src: portonInstalado,
    title: "Portón de dos hojas instalado",
    subtitle: "Frente completo con puerta peatonal y cerramiento",
    category: "portones",
  },
  {
    id: "gal-porton-taller",
    src: portonTaller,
    title: "Portón con herrería artesanal y malla desplegada",
    subtitle: "Terminación antes de montaje en obra",
    category: "portones",
  },
  {
    id: "gal-cestos-1",
    src: cestosTanda1,
    title: "Tanda de cestos reforzados",
    subtitle: "Producción en serie para veredas y espacios públicos",
    category: "serie",
  },
  {
    id: "gal-cestos-2",
    src: cestosTanda2,
    title: "Cestos metálicos pintados",
    subtitle: "Lote terminado listo para entrega",
    category: "serie",
  },
  {
    id: "gal-cilindro-1",
    src: cilindroTaller1,
    title: "Rolado de chapa en taller",
    subtitle: "Cilindros de acero en proceso de armado",
    category: "serie",
  },
  {
    id: "gal-cilindro-2",
    src: cilindroTaller2,
    title: "Control de medidas y soldadura",
    subtitle: "Fabricación propia en nuestro taller de Mayor Buratovich",
    category: "serie",
  },
];

export const QUOTE_TOPICS = [
  "Chulengo MK",
  "Frente / tapa de parrilla guillotina",
  "Tráiler playo o acoplado",
  "Portón, reja o cerramiento a medida",
  "Cestos reforzados (por unidad o tanda)",
  "Mantenimiento de tambo / trabajo para el agro",
  "Otro trabajo metalúrgico a medida",
];
