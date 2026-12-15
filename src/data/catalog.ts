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
  code: string;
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
  code: string;
  title: string;
  description: string;
  highlights: string[];
}

export const BRAND_IMAGES = {
  logo: logoMk,
  hero: chulengosMk,
};

export const CATEGORY_FILTERS: { key: CategoryKey; label: string }[] = [
  { key: "todos", label: "Todos" },
  { key: "parrillas", label: "Parrillas y Chulengos" },
  { key: "trailers", label: "Tráilers y Agro" },
  { key: "portones", label: "Portones y Herrería" },
  { key: "serie", label: "Por Cantidad" },
];

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: "agro",
    code: "01",
    title: "Agro y mantenimiento de tambos",
    description:
      "Atendemos establecimientos rurales en Mayor Buratovich y la zona: reparaciones estructurales, soldadura y armado de equipos de trabajo.",
    highlights: [
      "Mantenimiento general de tambos",
      "Montaje de aros giratorios y refuerzo de chasis",
      "Tráilers playos armados por encargo",
    ],
  },
  {
    id: "ciudad",
    code: "02",
    title: "Herrería, parrillas y frentes a medida",
    description:
      "Tomamos las medidas en obra, fabricamos en el taller con chapa negra reforzada y dejamos el trabajo instalado.",
    highlights: [
      "Frentes y tapas de parrilla tipo guillotina",
      "Chulengos MK completos con fogonero lateral",
      "Portones de dos hojas, herrajes y cerramientos",
    ],
  },
  {
    id: "serie",
    code: "03",
    title: "Fabricación por encargo y en cantidad",
    description:
      "Cortamos, rolamos y soldamos piezas repetitivas para comercios, municipios y obras particulares.",
    highlights: [
      "Cestos reforzados para veredas y plazas",
      "Cilindros y piezas en chapa rolada a medida",
      "Presupuesto sin cargo antes de arrancar",
    ],
  },
];

export const PRODUCTS: ProductWork[] = [
  {
    id: "chulengos-mk",
    category: "parrillas",
    categoryLabel: "Parrillas y Chulengos",
    code: "MK-01",
    title: "Chulengos MK",
    badge: "Fabricación propia",
    description:
      "Chulengo de tambor reforzado con terminación MK, listo para usar en el patio o llevar al campo.",
    specs: [
      "Tambor con tapa bisagrada y chimenea",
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
    code: "MK-02",
    title: "Frente y tapa de parrilla guillotina",
    badge: "A medida e instalado",
    description:
      "Sistema deslizable vertical liviano en chapa negra reforzada con emblema MK calado. También hacemos tapas, herrajes y fogoneros.",
    specs: [
      "Guía vertical liviana y pareja al subir",
      "Chapa negra reforzada",
      "Medición, fabricación y colocación",
      "Opción de herrajes y fogonero a medida",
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
    code: "MK-03",
    title: "Tráiler playo de un eje",
    badge: "Por encargo",
    description:
      "Armado por pedido para trasladar carga, máquinas chicas o herramientas. Medidas y capacidad según lo que necesites llevar.",
    specs: [
      "Piso de chapa semilla de melón antideslizante",
      "Guardabarros reforzados",
      "Ganchos de amarre soldados en el perímetro",
      "Lanza en V con acople reforzado",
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
    code: "MK-04",
    title: "Portón de dos hojas a medida",
    badge: "Herrería artesanal",
    description:
      "Frentes y cerramientos armados con perfil estructural, malla desplegada y detalles en hierro forjado a mano.",
    specs: [
      "Dos hojas reforzadas según el ancho del frente",
      "Malla desplegada soldada al marco",
      "Detalles de herrería artesanal",
      "Incluye puerta peatonal si el frente lo requiere",
    ],
    image: portonInstalado,
    secondaryImage: portonTaller,
    secondaryLabel: "Ver en taller",
    whatsappTopic: "un portón o cerramiento a medida",
  },
  {
    id: "cestos-reforzados",
    category: "serie",
    categoryLabel: "Por Cantidad",
    code: "MK-05",
    title: "Cestos reforzados",
    badge: "Por unidad o tanda",
    description:
      "Cestos de chapa rolada preparados para uso diario en veredas, plazas y espacios públicos. Se entregan pintados por unidad o por lote.",
    specs: [
      "Cilindro de chapa rolada con aros de refuerzo",
      "Patas firmes con base para amurar o apoyar",
      "Pintura protectora para intemperie",
      "Stock por encargo en cantidad",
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
    code: "MK-06",
    title: "Chasis, aros giratorios y agro",
    badge: "Agro y tambos",
    description:
      "Montaje de platos giratorios en acoplados rurales, refuerzos de chasis y trabajos de mantenimiento para tambos.",
    specs: [
      "Instalación de aro / plato giratorio",
      "Soldadura y refuerzo de chasis agrícolas",
      "Mantenimiento de instalaciones de tambo",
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
    title: "Frente de parrilla guillotina — cerrado",
    subtitle: "Chapa negra reforzada con emblema MK calado",
    category: "parrillas",
  },
  {
    id: "gal-parrilla-abierta",
    src: parrillaAbierta,
    title: "Frente de parrilla guillotina — abierto",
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
    title: "Tráiler playo — frente y lanza",
    subtitle: "Estructura en V lista para enganche",
    category: "trailers",
  },
  {
    id: "gal-aro-giratorio",
    src: aroGiratorio,
    title: "Montaje de aro giratorio en chasis",
    subtitle: "Reparación y armado para acoplados rurales",
    category: "trailers",
  },
  {
    id: "gal-porton-instalado",
    src: portonInstalado,
    title: "Portón de dos hojas instalado",
    subtitle: "Frente completo con puerta peatonal",
    category: "portones",
  },
  {
    id: "gal-porton-taller",
    src: portonTaller,
    title: "Portón con herrería artesanal y malla",
    subtitle: "Listo en taller antes del montaje en obra",
    category: "portones",
  },
  {
    id: "gal-cestos-1",
    src: cestosTanda1,
    title: "Tanda de cestos reforzados",
    subtitle: "Lote completo para veredas y espacios públicos",
    category: "serie",
  },
  {
    id: "gal-cestos-2",
    src: cestosTanda2,
    title: "Cestos metálicos pintados",
    subtitle: "Terminación gris industrial lista para entregar",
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
    title: "Control de medidas en banco",
    subtitle: "Fabricación propia en Mayor Buratovich",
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
