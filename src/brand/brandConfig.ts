export type VersionId =
  | 'amarillo-filamento'
  | 'celeste-niebla'
  | 'salvia-suave'
  | 'azul-tension'
  | 'azul-profundo';

export type SymbolStyleId =
  | 'punto-luz'
  | 'lamparita-monocroma'
  | 'nodo-electrico'
  | 'contacto-sutil';

export type WordmarkWeight = 600 | 700;

export interface BrandVersion {
  id: VersionId;
  number: string;
  name: string;
  family: 'Pastel' | 'Azul Discreta';
  primaryHex: string;
  secondaryHex: string;
  softSurfaceHex: string;
  darkSurfaceHex: string;
  inkOnPrimary: '#161D28' | '#FFFFFF';
  inkOnDark: '#FFFFFF';
  symbolInkOnLight: string;
  symbolSecondaryOnLight: string;
  symbolInkOnDark: string;
  symbolSecondaryOnDark: string;
  defaultSymbol: SymbolStyleId;
  description: string;
}

export const BRAND_VERSIONS: BrandVersion[] = [
  {
    id: 'amarillo-filamento',
    number: '01',
    name: 'Amarillo Filamento',
    family: 'Pastel',
    primaryHex: '#FFD15C',
    secondaryHex: '#BFD7FF',
    softSurfaceHex: '#FFF5D6',
    darkSurfaceHex: '#161D28',
    inkOnPrimary: '#161D28',
    inkOnDark: '#FFFFFF',
    symbolInkOnLight: '#161D28',
    symbolSecondaryOnLight: '#FFD15C',
    symbolInkOnDark: '#FFFFFF',
    symbolSecondaryOnDark: '#FFD15C',
    defaultSymbol: 'punto-luz',
    description: 'Pastel cálido protagonista. Simpático, luminoso y con grafito como ancla técnica.',
  },
  {
    id: 'celeste-niebla',
    number: '02',
    name: 'Celeste Niebla',
    family: 'Pastel',
    primaryHex: '#BFD7FF',
    secondaryHex: '#FFD15C',
    softSurfaceHex: '#EEF4FF',
    darkSurfaceHex: '#161D28',
    inkOnPrimary: '#161D28',
    inkOnDark: '#FFFFFF',
    symbolInkOnLight: '#161D28',
    symbolSecondaryOnLight: '#BFD7FF',
    symbolInkOnDark: '#FFFFFF',
    symbolSecondaryOnDark: '#BFD7FF',
    defaultSymbol: 'punto-luz',
    description: 'Pastel celeste sereno. Transmite aire limpio, trato amable y orden técnico.',
  },
  {
    id: 'salvia-suave',
    number: '03',
    name: 'Salvia Suave',
    family: 'Pastel',
    primaryHex: '#BEE7D8',
    secondaryHex: '#FFD15C',
    softSurfaceHex: '#ECF8F3',
    darkSurfaceHex: '#161D28',
    inkOnPrimary: '#161D28',
    inkOnDark: '#FFFFFF',
    symbolInkOnLight: '#161D28',
    symbolSecondaryOnLight: '#BEE7D8',
    symbolInkOnDark: '#FFFFFF',
    symbolSecondaryOnDark: '#BEE7D8',
    defaultSymbol: 'punto-luz',
    description: 'Pastel verde salvia tranquilo. Asociado a seguridad eléctrica, eficiencia y calma.',
  },
  {
    id: 'azul-tension',
    number: '04',
    name: 'Azul Tensión',
    family: 'Azul Discreta',
    primaryHex: '#234674',
    secondaryHex: '#4C73A6',
    softSurfaceHex: '#E4ECF5',
    darkSurfaceHex: '#161D28',
    inkOnPrimary: '#FFFFFF',
    inkOnDark: '#FFFFFF',
    symbolInkOnLight: '#234674',
    symbolSecondaryOnLight: '#4C73A6',
    symbolInkOnDark: '#DCE6F2',
    symbolSecondaryOnDark: '#89ABD4',
    defaultSymbol: 'nodo-electrico',
    description: 'Azul eléctrico cobalto discreto. Muy profesional, técnico y sin estridencias.',
  },
  {
    id: 'azul-profundo',
    number: '05',
    name: 'Azul Profundo',
    family: 'Azul Discreta',
    primaryHex: '#1C2E4A',
    secondaryHex: '#5A7EA8',
    softSurfaceHex: '#E1E7F0',
    darkSurfaceHex: '#111927',
    inkOnPrimary: '#FFFFFF',
    inkOnDark: '#FFFFFF',
    symbolInkOnLight: '#1C2E4A',
    symbolSecondaryOnLight: '#5A7EA8',
    symbolInkOnDark: '#DCE6F2',
    symbolSecondaryOnDark: '#89ABD4',
    defaultSymbol: 'lamparita-monocroma',
    description: 'Azul marino eléctrico sobrio. Máxima discreción y elegancia corporativa.',
  },
];

export const SYMBOL_OPTIONS: {
  id: SymbolStyleId;
  label: string;
  description: string;
}[] = [
  {
    id: 'punto-luz',
    label: 'Lamparita en el punto (con relleno suave)',
    description: 'Ideal para las 3 versiones pasteles.',
  },
  {
    id: 'lamparita-monocroma',
    label: 'Lamparita monocroma lineal',
    description: 'Trazo fino del mismo color, súper discreta.',
  },
  {
    id: 'nodo-electrico',
    label: 'Nodo eléctrico de plano',
    description: 'Símbolo técnico de punto de conexión.',
  },
  {
    id: 'contacto-sutil',
    label: 'Punto con corte de fase',
    description: 'Punto geométrico con micro-corte diagonal.',
  },
];

export interface BudgetItem {
  id: string;
  description: string;
  amount: number;
}

export interface EditableBrandData {
  ownerName: string;
  taglineLine1: string;
  taglineLine2: string;
  phone: string;
  instagram: string;
  email: string;
  zone: string;
  services: [string, string, string, string];
  storyHeadline: string;
  storyBody: string;
  storyCta: string;
  budgetClient: string;
  budgetProject: string;
  budgetValidity: string;
  budgetItems: BudgetItem[];
}

export const DEFAULT_BRAND_DATA: EditableBrandData = {
  ownerName: 'Rodrigo Lerda',
  taglineLine1: 'Servicios Eléctricos',
  taglineLine2: 'de Rodrigo Lerda',
  phone: '+54 9 351 555-0148',
  instagram: '@punto.electricidad',
  email: 'rodrigolerda87@gmail.com',
  zone: 'Córdoba y alrededores · Instalador Electricista',
  services: [
    'Instalaciones domiciliarias y comerciales',
    'Tableros seccionales y puestas a tierra',
    'Iluminación interior, exterior y LED',
    'Urgencias y mantenimiento eléctrico',
  ],
  storyHeadline: '¿Tu tablero eléctrico salta seguido o está desordenado?',
  storyBody: 'Revisión técnica, protecciones al día y trabajo prolijo para tu casa o local.',
  storyCta: 'Consultá por WhatsApp',
  budgetClient: 'Familia Martínez',
  budgetProject: 'Renovación de tablero seccional y puesta a tierra',
  budgetValidity: 'Validez: 15 días',
  budgetItems: [
    { id: '1', description: 'Gabinete embutido 12 bocas + peines de conexión', amount: 68000 },
    { id: '2', description: 'Disyuntor diferencial 2×40A + 4 llaves térmicas', amount: 94500 },
    { id: '3', description: 'Mano de obra, cableado normalizado y rotulado', amount: 85000 },
  ],
};
