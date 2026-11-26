import React, { useEffect, useState } from 'react';
import {
  Download,
  Instagram,
  Mail,
  Maximize2,
  Phone,
  Plus,
  Printer,
  ShieldCheck,
  Trash2,
  Wrench,
  X,
} from 'lucide-react';
import {
  BrandVersion,
  EditableBrandData,
  SymbolStyleId,
  WordmarkWeight,
} from '../brand/brandConfig';
import {
  buildAvatarSvg,
  buildBreakerStickerSvg,
  buildCardBackSvg,
  buildCardFrontSvg,
  buildStorySvg,
  downloadPngFromSvg,
  downloadSvgFile,
} from '../utils/exportKit';
import { PuntoLogo } from './PuntoLogo';

interface BrandingPiecesSectionProps {
  version: BrandVersion;
  symbol: SymbolStyleId;
  weight: WordmarkWeight;
  data: EditableBrandData;
  onChangeData: (next: EditableBrandData) => void;
}

type PieceId =
  | 'tarjeta'
  | 'perfil'
  | 'story'
  | 'indumentaria'
  | 'vehiculo'
  | 'calco'
  | 'presupuesto';

interface PieceSpec {
  id: PieceId;
  number: string;
  title: string;
  dimensions: string;
  specs: string;
}

const PIECE_SPECS: PieceSpec[] = [
  {
    id: 'tarjeta',
    number: '01',
    title: 'Tarjeta de Presentación (Frente y Dorso)',
    dimensions: '85 × 55 mm · Demasía 91 × 61 mm · 300 DPI',
    specs: 'Frente con marco técnico sutil y logo centrado · Dorso con servicios, contacto y redes.',
  },
  {
    id: 'perfil',
    number: '02',
    title: 'Imagen de Perfil (Redes y WhatsApp)',
    dimensions: '1080 × 1080 px · Área segura circular Ø 860 px',
    specs: 'Encuadre 1:1 pensado para recorte circular de WhatsApp Business e Instagram sin cortar letras.',
  },
  {
    id: 'story',
    number: '03',
    title: 'Ejemplo de Story de Instagram',
    dimensions: '1080 × 1920 px (9:16) · Zona segura 1080 × 1420 px',
    specs: 'Márgenes de 250 px arriba y abajo libres para que no los tape la interfaz de Instagram.',
  },
  {
    id: 'indumentaria',
    number: '04',
    title: 'Indumentaria de Trabajo',
    dimensions: 'Pecho izq. 9 × 4,5 cm · Espalda 26 × 13 cm',
    specs: 'Frente bordado o estampado compacto en pecho izquierdo y espalda amplia legible a distancia.',
  },
  {
    id: 'vehiculo',
    number: '05',
    title: 'Ploteo de Vehículo Utilitario',
    dimensions: 'Lateral 115 × 45 cm · Puertas 48 × 24 cm · Luneta 65 × 22 cm',
    specs: 'Vinilo de corte de alta durabilidad con lectura rápida en movimiento.',
  },
  {
    id: 'calco',
    number: '06',
    title: 'Calco para Tablero Eléctrico',
    dimensions: '70 × 45 mm · Esquinas R 3 mm · Vinilo adhesivo',
    specs: 'Etiqueta resistente para identificar tableros intervenidos y dejar teléfono de asistencia.',
  },
  {
    id: 'presupuesto',
    number: '07',
    title: 'Presupuesto Editable con la Imagen',
    dimensions: 'Hoja A4 · 210 × 297 mm · Márgenes 18 mm',
    specs: 'Podés editar cliente, obra e ítems aquí mismo e imprimir o guardar como PDF.',
  },
];

export const BrandingPiecesSection: React.FC<BrandingPiecesSectionProps> = ({
  version,
  symbol,
  weight,
  data,
  onChangeData,
}) => {
  const [selectedPiece, setSelectedPiece] = useState<PieceId | null>(null);
  const [avatarBgMode, setAvatarBgMode] = useState<'version' | 'dark' | 'light'>('version');
  const [showStorySafeZone, setShowStorySafeZone] = useState<boolean>(true);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedPiece(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const isPastel = version.family === 'Pastel';
  const cardFrontBg = isPastel ? '#161D28' : version.primaryHex;
  const frameStroke = isPastel ? version.primaryHex : '#DCE6F2';

  const avatarBg =
    avatarBgMode === 'light'
      ? '#FFFFFF'
      : avatarBgMode === 'dark'
        ? version.darkSurfaceHex
        : version.primaryHex;
  const avatarIsDark =
    avatarBgMode === 'dark' || (avatarBgMode === 'version' && version.inkOnPrimary === '#FFFFFF');
  const avatarInk = avatarIsDark ? '#FFFFFF' : '#161D28';
  const avatarMuted = avatarIsDark ? '#C5D0E0' : '#49566B';
  const avatarSymPrimary = avatarIsDark
    ? version.symbolInkOnDark
    : avatarBgMode === 'version'
      ? '#FFFFFF'
      : version.symbolInkOnLight;
  const avatarSymSecondary = avatarIsDark
    ? version.symbolSecondaryOnDark
    : avatarBgMode === 'version'
      ? '#161D28'
      : version.symbolSecondaryOnLight;

  const budgetTotal = data.budgetItems.reduce((sum, item) => sum + (Number(item.amount) || 0), 0);

  const updateBudgetItem = (id: string, field: 'description' | 'amount', val: string) => {
    const next = data.budgetItems.map((item) => {
      if (item.id !== id) return item;
      if (field === 'description') return { ...item, description: val };
      const num = parseInt(val.replace(/\D/g, ''), 10);
      return { ...item, amount: Number.isNaN(num) ? 0 : num };
    });
    onChangeData({ ...data, budgetItems: next });
  };

  const addBudgetItem = () => {
    const nextId = String(Date.now());
    onChangeData({
      ...data,
      budgetItems: [...data.budgetItems, { id: nextId, description: 'Nuevo ítem eléctrico', amount: 25000 }],
    });
  };

  const removeBudgetItem = (id: string) => {
    if (data.budgetItems.length <= 1) return;
    onChangeData({
      ...data,
      budgetItems: data.budgetItems.filter((item) => item.id !== id),
    });
  };

  const formatARS = (n: number) =>
    `$ ${n.toLocaleString('es-AR')}`;

  const renderCardPiece = (enlarged = false) => (
    <div className={`grid grid-cols-1 md:grid-cols-2 gap-5 ${enlarged ? 'max-w-4xl mx-auto' : ''}`}>
      {/* Card Front with Subtle Architectural Frame */}
      <div className="flex flex-col gap-2.5">
        <div className="flex items-center justify-between text-[11px] text-[#626E80]">
          <span>Frente · Marco sutil (margen 4,5 mm)</span>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              downloadSvgFile(
                buildCardFrontSvg(version, symbol, weight, data),
                `punto-tarjeta-frente-${version.id}.svg`
              );
            }}
            className="inline-flex items-center gap-1 font-medium text-[#161D28] hover:underline cursor-pointer"
          >
            <Download className="w-3 h-3" />
            SVG
          </button>
        </div>
        <div
          className="relative rounded-xl aspect-[85/55] p-4 flex items-center justify-center shadow-sm overflow-hidden"
          style={{ backgroundColor: cardFrontBg }}
        >
          {/* Subtle inner architectural frame so front doesn't look empty */}
          <div
            className="w-full h-full rounded-lg relative flex items-center justify-center"
            style={{ border: `1px solid ${frameStroke}55` }}
          >
            {/* Corner ticks */}
            <span
              className="absolute -top-[1px] left-5 w-6 h-[2px]"
              style={{ backgroundColor: frameStroke }}
            />
            <span
              className="absolute -bottom-[1px] right-5 w-6 h-[2px]"
              style={{ backgroundColor: frameStroke }}
            />
            <PuntoLogo
              symbol={symbol}
              accentColor={version.symbolInkOnDark}
              secondaryAccent={version.symbolSecondaryOnDark}
              inkColor="#FFFFFF"
              mutedInkColor="#C5D0E0"
              weight={weight}
              size={enlarged ? 'lg' : 'md'}
              align="center"
              taglineLine1={data.taglineLine1}
              taglineLine2={data.taglineLine2}
            />
          </div>
        </div>
      </div>

      {/* Card Back: Services, Contact & Socials */}
      <div className="flex flex-col gap-2.5">
        <div className="flex items-center justify-between text-[11px] text-[#626E80]">
          <span>Dorso · Servicios, contacto y redes</span>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              downloadSvgFile(
                buildCardBackSvg(version, data),
                `punto-tarjeta-dorso-${version.id}.svg`
              );
            }}
            className="inline-flex items-center gap-1 font-medium text-[#161D28] hover:underline cursor-pointer"
          >
            <Download className="w-3 h-3" />
            SVG
          </button>
        </div>
        <div className="rounded-xl bg-white border border-[#161D28]/15 aspect-[85/55] p-4 sm:p-5 flex flex-col justify-between shadow-sm overflow-hidden">
          {/* Top bar */}
          <div>
            <div
              className="h-1.5 w-full rounded-full mb-3"
              style={{ backgroundColor: version.primaryHex }}
            />
            <div className="flex items-baseline justify-between gap-2">
              <div>
                <div className="font-display font-bold text-sm sm:text-base text-[#161D28] leading-tight">
                  {data.ownerName}
                </div>
                <div className="text-[10px] sm:text-[11px] text-[#626E80] leading-tight mt-0.5">
                  {data.zone}
                </div>
              </div>
              <span className="font-display font-bold text-xs text-[#161D28] shrink-0">
                Punto.
              </span>
            </div>
          </div>

          {/* Two columns: Services + Contact/Socials */}
          <div className="grid grid-cols-12 gap-3 my-auto pt-2">
            <div className="col-span-6 space-y-1">
              <div className="text-[9px] font-bold uppercase tracking-wider text-[#626E80] mb-1">
                Servicios
              </div>
              {data.services.map((srv, i) => (
                <div key={i} className="flex items-start gap-1.5 text-[10px] text-[#161D28] leading-tight">
                  <span
                    className="w-1.5 h-1.5 rounded-full mt-1 shrink-0"
                    style={{ backgroundColor: version.primaryHex }}
                  />
                  <span className="line-clamp-2">{srv}</span>
                </div>
              ))}
            </div>

            <div
              className="col-span-6 rounded-lg p-2.5 flex flex-col justify-between text-[10px]"
              style={{ backgroundColor: version.softSurfaceHex }}
            >
              <div>
                <div className="text-[9px] font-bold uppercase tracking-wider text-[#626E80] mb-1">
                  Contacto y Redes
                </div>
                <div className="flex items-center gap-1.5 font-mono font-semibold text-[#161D28] truncate">
                  <Phone className="w-2.5 h-2.5 shrink-0" />
                  <span className="truncate">{data.phone}</span>
                </div>
                <div className="flex items-center gap-1.5 font-medium text-[#161D28] mt-1 truncate">
                  <Instagram className="w-2.5 h-2.5 shrink-0" />
                  <span className="truncate">{data.instagram}</span>
                </div>
                <div className="flex items-center gap-1.5 text-[#49566B] mt-1 truncate">
                  <Mail className="w-2.5 h-2.5 shrink-0" />
                  <span className="truncate">{data.email}</span>
                </div>
              </div>
            </div>
          </div>

          <div
            className="h-0.5 w-full rounded-full"
            style={{ backgroundColor: version.secondaryHex }}
          />
        </div>
      </div>
    </div>
  );

  const renderProfilePiece = (enlarged = false) => (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-1 p-1 bg-[#F6F8FA] rounded-lg">
          {(
            [
              { id: 'version', label: 'Color versión' },
              { id: 'dark', label: 'Oscuro' },
              { id: 'light', label: 'Claro' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setAvatarBgMode(tab.id);
              }}
              className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors cursor-pointer ${
                avatarBgMode === tab.id
                  ? 'bg-white text-[#161D28] shadow-xs'
                  : 'text-[#626E80] hover:text-[#161D28]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              const svg = buildAvatarSvg(version, symbol, weight, data, avatarBgMode);
              downloadPngFromSvg(svg, 1080, 1080, `punto-perfil-1080x1080-${version.id}.png`);
            }}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#161D28] text-white text-[11px] font-medium hover:bg-[#234674] transition-colors cursor-pointer"
          >
            <Download className="w-3 h-3" />
            PNG 1080px
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              downloadSvgFile(
                buildAvatarSvg(version, symbol, weight, data, avatarBgMode),
                `punto-perfil-1080x1080-${version.id}.svg`
              );
            }}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[#161D28]/15 text-[#161D28] text-[11px] font-medium hover:bg-[#F6F8FA] transition-colors cursor-pointer"
          >
            SVG
          </button>
        </div>
      </div>

      <div className={`grid grid-cols-2 gap-4 items-center ${enlarged ? 'max-w-lg mx-auto py-4' : ''}`}>
        {/* 1080x1080 Square with Circular Safe Zone */}
        <div className="flex flex-col items-center gap-1.5">
          <div
            className="relative w-full aspect-square rounded-xl border border-[#161D28]/12 flex items-center justify-center overflow-hidden"
            style={{ backgroundColor: avatarBg }}
          >
            <div
              className="absolute inset-[10%] rounded-full border border-dashed pointer-events-none"
              style={{ borderColor: `${avatarInk}35` }}
            />
            <PuntoLogo
              symbol={symbol}
              accentColor={avatarSymPrimary}
              secondaryAccent={avatarSymSecondary}
              inkColor={avatarInk}
              mutedInkColor={avatarMuted}
              weight={weight}
              size={enlarged ? 'md' : 'sm'}
              align="center"
              taglineLine1={data.taglineLine1}
              taglineLine2={data.taglineLine2}
            />
          </div>
          <span className="text-[10px] font-mono tabular-nums text-[#626E80]">
            Lienzo 1080 × 1080 px
          </span>
        </div>

        {/* Circular Crop Preview (WhatsApp / IG) */}
        <div className="flex flex-col items-center gap-1.5">
          <div className="w-full aspect-square flex items-center justify-center bg-[#F6F8FA] rounded-xl p-3">
            <div
              className="w-full aspect-square rounded-full border border-[#161D28]/15 flex items-center justify-center shadow-sm overflow-hidden"
              style={{ backgroundColor: avatarBg }}
            >
              <PuntoLogo
                symbol={symbol}
                accentColor={avatarSymPrimary}
                secondaryAccent={avatarSymSecondary}
                inkColor={avatarInk}
                mutedInkColor={avatarMuted}
                weight={weight}
                size={enlarged ? 'md' : 'xs'}
                align="center"
                taglineLine1={data.taglineLine1}
                taglineLine2={data.taglineLine2}
              />
            </div>
          </div>
          <span className="text-[10px] font-mono tabular-nums text-[#626E80]">
            Recorte circular Ø 860 px
          </span>
        </div>
      </div>
    </div>
  );

  const renderStoryPiece = (enlarged = false) => (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setShowStorySafeZone((v) => !v);
          }}
          className="text-[11px] font-medium text-[#626E80] hover:text-[#161D28] cursor-pointer"
        >
          {showStorySafeZone ? 'Ocultar guía zona segura (250 px)' : 'Ver guía zona segura'}
        </button>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              downloadPngFromSvg(
                buildStorySvg(version, symbol, weight, data),
                1080,
                1920,
                `punto-story-1080x1920-${version.id}.png`
              );
            }}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#161D28] text-white text-[11px] font-medium hover:bg-[#234674] transition-colors cursor-pointer"
          >
            <Download className="w-3 h-3" />
            PNG 1080×1920
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              downloadSvgFile(
                buildStorySvg(version, symbol, weight, data),
                `punto-story-1080x1920-${version.id}.svg`
              );
            }}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[#161D28]/15 text-[#161D28] text-[11px] font-medium hover:bg-[#F6F8FA] transition-colors cursor-pointer"
          >
            SVG
          </button>
        </div>
      </div>

      <div className="flex justify-center">
        <div
          className={`relative rounded-2xl overflow-hidden flex flex-col justify-between p-4 shadow-sm ${
            enlarged ? 'w-[300px]' : 'w-[215px]'
          } aspect-[9/16]`}
          style={{ backgroundColor: isPastel ? '#161D28' : version.primaryHex }}
        >
          {/* Top Safe Zone Guide */}
          {showStorySafeZone && (
            <div className="absolute top-0 inset-x-0 h-[13%] border-b border-dashed border-white/30 bg-black/15 flex items-center justify-center pointer-events-none">
              <span className="font-mono text-[9px] text-white/75">250 px libre (UI IG)</span>
            </div>
          )}

          {/* Story Header Logo */}
          <div className="pt-8 flex justify-center">
            <PuntoLogo
              symbol={symbol}
              accentColor={version.symbolInkOnDark}
              secondaryAccent={version.symbolSecondaryOnDark}
              inkColor="#FFFFFF"
              mutedInkColor="#C5D0E0"
              weight={weight}
              size={enlarged ? 'md' : 'sm'}
              align="center"
              taglineLine1={data.taglineLine1}
              taglineLine2={data.taglineLine2}
            />
          </div>

          {/* Story Main Content Box */}
          <div
            className="rounded-xl p-3.5 text-[#161D28] my-auto"
            style={{ backgroundColor: isPastel ? version.primaryHex : '#FFFFFF' }}
          >
            <h4
              className={`font-display font-bold leading-snug ${
                enlarged ? 'text-base' : 'text-xs'
              }`}
            >
              {data.storyHeadline}
            </h4>
            <p className={`text-[#3A4354] mt-1.5 leading-snug ${enlarged ? 'text-xs' : 'text-[10px]'}`}>
              {data.storyBody}
            </p>
            <div className="mt-2.5 pt-2 border-t border-[#161D28]/12 space-y-1">
              {data.services.slice(0, 3).map((s, idx) => (
                <div key={idx} className="flex items-center gap-1.5 text-[9.5px] font-medium">
                  <span className="w-1 h-1 rounded-full bg-[#161D28] shrink-0" />
                  <span className="truncate">{s}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Story Bottom CTA */}
          <div className="pb-7 space-y-1.5">
            <div className="rounded-lg bg-white px-3 py-2 text-center">
              <div className="text-[10px] font-bold text-[#161D28]">{data.storyCta}</div>
              <div className="font-mono text-[11px] font-semibold text-[#161D28] tabular-nums">
                {data.phone}
              </div>
            </div>
            <div className="text-center text-[9px] text-white/75 truncate">
              {data.instagram}
            </div>
          </div>

          {/* Bottom Safe Zone Guide */}
          {showStorySafeZone && (
            <div className="absolute bottom-0 inset-x-0 h-[13%] border-t border-dashed border-white/30 bg-black/15 flex items-center justify-center pointer-events-none">
              <span className="font-mono text-[9px] text-white/75">250 px libre</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  const renderApparelPiece = (enlarged = false) => {
    const shirtFill = isPastel ? '#161D28' : version.primaryHex;
    const collarStroke = isPastel ? version.primaryHex : '#DCE6F2';
    const shirtTrim = isPastel ? version.primaryHex : '#DCE6F2';

    return (
      <div className={`grid grid-cols-2 gap-3 ${enlarged ? 'max-w-2xl mx-auto py-4' : ''}`}>
        {/* Front Polo */}
        <div className="rounded-xl bg-[#E8ECF0] p-3.5 flex flex-col items-center justify-between">
          <div className="text-[10px] font-medium text-[#626E80] mb-1">
            Frente · Pecho 9 × 4,5 cm
          </div>
          <div className="relative w-full max-w-[180px]">
            <svg viewBox="0 0 220 200" className="w-full h-auto" fill="none">
              <path
                d="M66 20L32 38L10 86L40 100L54 68V186H166V68L180 100L210 86L188 38L154 20H66Z"
                fill={shirtFill}
              />
              <path
                d="M80 20L110 48L140 20L130 12C118 17 102 17 90 12L80 20Z"
                fill="#101722"
                fillOpacity="0.25"
                stroke={collarStroke}
                strokeWidth="2"
              />
              <path d="M14 78L42 93" stroke={shirtTrim} strokeWidth="2.5" strokeLinecap="round" />
              <path d="M206 78L178 93" stroke={shirtTrim} strokeWidth="2.5" strokeLinecap="round" />
            </svg>
            <div
              className="absolute"
              style={{ top: '38%', right: '25%', transform: 'scale(0.34)', transformOrigin: 'center' }}
            >
              <PuntoLogo
                symbol={symbol}
                accentColor={version.symbolInkOnDark}
                secondaryAccent={version.symbolSecondaryOnDark}
                inkColor="#FFFFFF"
                mutedInkColor="#C5D0E0"
                weight={weight}
                size="sm"
                align="center"
                taglineLine1={data.taglineLine1}
                taglineLine2={data.taglineLine2}
              />
            </div>
          </div>
          <span className="font-mono text-[10px] tabular-nums text-[#626E80] mt-1">
            90 × 45 mm bordado
          </span>
        </div>

        {/* Back Polo */}
        <div className="rounded-xl bg-[#E8ECF0] p-3.5 flex flex-col items-center justify-between">
          <div className="text-[10px] font-medium text-[#626E80] mb-1">
            Espalda · Estampa 26 × 13 cm
          </div>
          <div className="relative w-full max-w-[180px]">
            <svg viewBox="0 0 220 200" className="w-full h-auto" fill="none">
              <path
                d="M66 20L32 38L10 86L40 100L54 68V186H166V68L180 100L210 86L188 38L154 20H66Z"
                fill={shirtFill}
              />
              <path d="M84 20C98 28 122 28 136 20" stroke={collarStroke} strokeWidth="2" />
            </svg>
            <div
              className="absolute inset-x-0 flex flex-col items-center"
              style={{ top: '34%', transform: 'scale(0.54)', transformOrigin: 'top center' }}
            >
              <PuntoLogo
                symbol={symbol}
                accentColor={version.symbolInkOnDark}
                secondaryAccent={version.symbolSecondaryOnDark}
                inkColor="#FFFFFF"
                mutedInkColor="#C5D0E0"
                weight={weight}
                size="sm"
                align="center"
                taglineLine1={data.taglineLine1}
                taglineLine2={data.taglineLine2}
              />
              <span className="mt-2 font-mono text-[11px] font-semibold text-white/90 whitespace-nowrap">
                {data.phone}
              </span>
            </div>
          </div>
          <span className="font-mono text-[10px] tabular-nums text-[#626E80] mt-1">
            260 × 130 mm serigrafía / DTF
          </span>
        </div>
      </div>
    );
  };

  const renderVehiclePiece = (enlarged = false) => (
    <div className={`w-full flex flex-col justify-center ${enlarged ? 'max-w-2xl mx-auto py-4' : ''}`}>
      <div className="rounded-xl bg-[#E8ECF0] p-4 relative overflow-hidden">
        <div className="relative">
          <svg viewBox="0 0 420 195" className="w-full h-auto" fill="none">
            <ellipse cx="210" cy="174" rx="184" ry="8" fill="#161D28" fillOpacity="0.12" />
            <path
              d="M36 148V64C36 46 48 36 66 36H268C284 36 294 42 308 58L344 86L382 96C392 99 398 107 398 118V148C398 154 393 158 387 158H48C41 158 36 154 36 148Z"
              fill="#FFFFFF"
              stroke="#161D28"
              strokeWidth="2.2"
            />
            <path d="M37 123H273L291 109H397V117H294L276 129H37V123Z" fill={version.softSurfaceHex} />
            <path d="M37 129H276L294 115H397V132H37V129Z" fill={version.primaryHex} />
            <path
              d="M276 48H298L334 84H276V48Z"
              fill="#D5DDE8"
              stroke="#161D28"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <line x1="262" y1="38" x2="262" y2="156" stroke="#161D28" strokeOpacity="0.18" strokeWidth="1.5" />
            <rect x="272" y="98" width="14" height="4" rx="2" fill="#161D28" />
            <rect x="30" y="142" width="16" height="14" rx="4" fill="#161D28" />
            <rect x="380" y="138" width="22" height="16" rx="4" fill="#161D28" />
            <circle cx="106" cy="156" r="24" fill="#161D28" />
            <circle cx="106" cy="156" r="13" fill="#E2E5EA" />
            <circle cx="106" cy="156" r="4.5" fill={version.primaryHex} />
            <circle cx="332" cy="156" r="24" fill="#161D28" />
            <circle cx="332" cy="156" r="13" fill="#E2E5EA" />
            <circle cx="332" cy="156" r="4.5" fill={version.primaryHex} />
            {/* Dimension Callout Lines */}
            <line x1="56" y1="22" x2="246" y2="22" stroke="#626E80" strokeWidth="1" strokeDasharray="3 2" />
            <text x="151" y="17" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="8" fill="#49566B">
              Panel 115 × 45 cm
            </text>
          </svg>

          <div
            className="absolute flex flex-col items-start"
            style={{
              top: '21%',
              left: '14%',
              transform: enlarged ? 'scale(0.74)' : 'scale(0.49)',
              transformOrigin: 'top left',
            }}
          >
            <PuntoLogo
              symbol={symbol}
              accentColor={version.symbolInkOnLight}
              secondaryAccent={version.symbolSecondaryOnLight}
              inkColor="#161D28"
              mutedInkColor="#626E80"
              weight={weight}
              size="md"
              align="left"
              taglineLine1={data.taglineLine1}
              taglineLine2={data.taglineLine2}
            />
            <div className="mt-2 font-mono text-[11px] font-semibold text-[#161D28] whitespace-nowrap">
              {data.phone} · {data.instagram}
            </div>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2 mt-3 text-[10px] font-mono tabular-nums text-[#626E80]">
        <div className="bg-[#F6F8FA] rounded-lg px-2.5 py-1.5">Lateral: 115×45 cm</div>
        <div className="bg-[#F6F8FA] rounded-lg px-2.5 py-1.5">Puerta: 48×24 cm</div>
        <div className="bg-[#F6F8FA] rounded-lg px-2.5 py-1.5">Luneta: 65×22 cm</div>
      </div>
    </div>
  );

  const renderStickerPiece = (enlarged = false) => (
    <div className={`w-full flex flex-col items-center ${enlarged ? 'max-w-lg mx-auto py-4' : ''}`}>
      <div className="w-full flex items-center justify-between text-[11px] text-[#626E80] mb-2.5">
        <span>Corte 70 × 45 mm · Radio 3 mm</span>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            downloadSvgFile(
              buildBreakerStickerSvg(version, symbol, weight, data),
              `punto-calco-tablero-70x45mm-${version.id}.svg`
            );
          }}
          className="inline-flex items-center gap-1 font-medium text-[#161D28] hover:underline cursor-pointer"
        >
          <Download className="w-3 h-3" />
          SVG
        </button>
      </div>

      <div className="w-full rounded-xl bg-[#E8ECF0] p-5 flex flex-col items-center justify-center">
        <div className="w-full max-w-[320px] aspect-[70/45] rounded-xl bg-white border-2 border-[#161D28] overflow-hidden shadow-sm flex flex-col justify-between">
          <div
            className="px-4 py-2 flex items-center justify-between border-b border-[#161D28]"
            style={{ backgroundColor: version.primaryHex, color: version.inkOnPrimary }}
          >
            <span className="text-[10.5px] font-bold uppercase tracking-wider flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" />
              Tablero Verificado
            </span>
            <span
              className="font-mono text-[10px] font-semibold text-[#161D28] px-1.5 py-0.5 rounded"
              style={{ backgroundColor: version.softSurfaceHex }}
            >
              220V
            </span>
          </div>

          <div className="px-4 py-3 flex items-center justify-between gap-3 my-auto">
            <PuntoLogo
              symbol={symbol}
              accentColor={version.symbolInkOnLight}
              secondaryAccent={version.symbolSecondaryOnLight}
              inkColor="#161D28"
              mutedInkColor="#626E80"
              weight={weight}
              size="sm"
              align="left"
              taglineLine1={data.taglineLine1}
              taglineLine2={data.taglineLine2}
            />
            <div className="text-right shrink-0">
              <div className="text-[9.5px] text-[#626E80] flex items-center justify-end gap-1">
                <Wrench className="w-3 h-3" />
                Asistencia
              </div>
              <div className="font-mono tabular-nums text-[11px] font-bold text-[#161D28] mt-0.5">
                {data.phone}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const activeModalSpec = PIECE_SPECS.find((p) => p.id === selectedPiece) ?? null;

  return (
    <section id="piezas" className="py-16 md:py-24 border-t border-[#161D28]/10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#626E80] mb-2">
              03. Kit Completo de Piezas · Versión Activa: {version.number}. {version.name}
            </p>
            <h2
              className="font-display text-3xl md:text-4xl font-bold tracking-tight text-[#161D28]"
              style={{ textWrap: 'balance' }}
            >
              Las siete aplicaciones reales, editables y con sus medidas.
            </h2>
          </div>
          <p className="text-sm text-[#626E80] max-w-md leading-relaxed">
            Cambiá de versión arriba para ver todas las piezas con ese color, o descargá directamente los archivos SVG y PNG listos para usar.
          </p>
        </div>

        {/* 6 Visual Pieces Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* 1. Tarjeta de Presentación (Spans 2 columns on desktop so Frente & Dorso sit side-by-side) */}
          <div className="lg:col-span-2 rounded-2xl border border-[#161D28]/12 bg-white p-6 flex flex-col justify-between">
            <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
              <div>
                <div className="text-xs font-mono tabular-nums text-[#626E80]">
                  {PIECE_SPECS[0].number} · {PIECE_SPECS[0].dimensions}
                </div>
                <h3 className="font-display text-xl font-bold text-[#161D28] mt-0.5">
                  {PIECE_SPECS[0].title}
                </h3>
                <p className="text-xs text-[#626E80] mt-1">{PIECE_SPECS[0].specs}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPiece('tarjeta')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F6F8FA] text-xs font-medium text-[#161D28] hover:bg-[#E8ECF0] transition-colors shrink-0 cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                Ampliar
              </button>
            </div>
            {renderCardPiece(false)}
          </div>

          {/* 2. Perfil de Redes y WhatsApp */}
          <div className="rounded-2xl border border-[#161D28]/12 bg-white p-6 flex flex-col justify-between">
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <div className="text-xs font-mono tabular-nums text-[#626E80]">
                  {PIECE_SPECS[1].number} · {PIECE_SPECS[1].dimensions}
                </div>
                <h3 className="font-display text-lg font-bold text-[#161D28] mt-0.5">
                  {PIECE_SPECS[1].title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPiece('perfil')}
                aria-label="Ampliar imagen de perfil"
                className="p-2 rounded-lg text-[#626E80] hover:text-[#161D28] hover:bg-[#F6F8FA] transition-colors shrink-0 cursor-pointer"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            </div>
            {renderProfilePiece(false)}
            <p className="text-xs text-[#626E80] mt-4">{PIECE_SPECS[1].specs}</p>
          </div>

          {/* 3. Ejemplo Story de Instagram */}
          <div className="rounded-2xl border border-[#161D28]/12 bg-white p-6 flex flex-col justify-between">
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <div className="text-xs font-mono tabular-nums text-[#626E80]">
                  {PIECE_SPECS[2].number} · {PIECE_SPECS[2].dimensions}
                </div>
                <h3 className="font-display text-lg font-bold text-[#161D28] mt-0.5">
                  {PIECE_SPECS[2].title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPiece('story')}
                aria-label="Ampliar story de Instagram"
                className="p-2 rounded-lg text-[#626E80] hover:text-[#161D28] hover:bg-[#F6F8FA] transition-colors shrink-0 cursor-pointer"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            </div>
            {renderStoryPiece(false)}
            <p className="text-xs text-[#626E80] mt-4">{PIECE_SPECS[2].specs}</p>
          </div>

          {/* 4. Indumentaria */}
          <div className="rounded-2xl border border-[#161D28]/12 bg-white p-6 flex flex-col justify-between">
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <div className="text-xs font-mono tabular-nums text-[#626E80]">
                  {PIECE_SPECS[3].number} · {PIECE_SPECS[3].dimensions}
                </div>
                <h3 className="font-display text-lg font-bold text-[#161D28] mt-0.5">
                  {PIECE_SPECS[3].title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPiece('indumentaria')}
                aria-label="Ampliar indumentaria"
                className="p-2 rounded-lg text-[#626E80] hover:text-[#161D28] hover:bg-[#F6F8FA] transition-colors shrink-0 cursor-pointer"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            </div>
            {renderApparelPiece(false)}
            <p className="text-xs text-[#626E80] mt-4">{PIECE_SPECS[3].specs}</p>
          </div>

          {/* 5. Vehículo */}
          <div className="rounded-2xl border border-[#161D28]/12 bg-white p-6 flex flex-col justify-between">
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <div className="text-xs font-mono tabular-nums text-[#626E80]">
                  {PIECE_SPECS[4].number} · {PIECE_SPECS[4].dimensions}
                </div>
                <h3 className="font-display text-lg font-bold text-[#161D28] mt-0.5">
                  {PIECE_SPECS[4].title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPiece('vehiculo')}
                aria-label="Ampliar vehículo"
                className="p-2 rounded-lg text-[#626E80] hover:text-[#161D28] hover:bg-[#F6F8FA] transition-colors shrink-0 cursor-pointer"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            </div>
            {renderVehiclePiece(false)}
            <p className="text-xs text-[#626E80] mt-4">{PIECE_SPECS[4].specs}</p>
          </div>

          {/* 6. Calco para Tablero Eléctrico */}
          <div className="lg:col-span-2 rounded-2xl border border-[#161D28]/12 bg-white p-6 flex flex-col justify-between">
            <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
              <div>
                <div className="text-xs font-mono tabular-nums text-[#626E80]">
                  {PIECE_SPECS[5].number} · {PIECE_SPECS[5].dimensions}
                </div>
                <h3 className="font-display text-lg font-bold text-[#161D28] mt-0.5">
                  {PIECE_SPECS[5].title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPiece('calco')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F6F8FA] text-xs font-medium text-[#161D28] hover:bg-[#E8ECF0] transition-colors shrink-0 cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                Ampliar
              </button>
            </div>
            {renderStickerPiece(false)}
            <p className="text-xs text-[#626E80] mt-4">{PIECE_SPECS[5].specs}</p>
          </div>
        </div>

        {/* 7. Presupuesto Editable A4 (210 x 297 mm) */}
        <div id="presupuesto" className="rounded-2xl border border-[#161D28]/12 bg-white p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-6 border-b border-[#161D28]/10">
            <div>
              <div className="text-xs font-mono tabular-nums text-[#626E80]">
                {PIECE_SPECS[6].number} · {PIECE_SPECS[6].dimensions}
              </div>
              <h3 className="font-display text-2xl font-bold text-[#161D28] mt-0.5">
                {PIECE_SPECS[6].title}
              </h3>
              <p className="text-xs text-[#626E80] mt-1">{PIECE_SPECS[6].specs}</p>
            </div>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#161D28] text-white text-xs font-semibold hover:bg-[#234674] transition-colors whitespace-nowrap shrink-0 self-start md:self-auto cursor-pointer print:hidden"
            >
              <Printer className="w-4 h-4" />
              Imprimir / Guardar PDF (A4)
            </button>
          </div>

          {/* Printable A4 Sheet Container */}
          <div className="max-w-3xl mx-auto rounded-xl border border-[#161D28]/15 bg-white p-6 md:p-10 shadow-sm print-sheet">
            {/* Brand Header */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 pb-6 border-b border-[#161D28]/15">
              <PuntoLogo
                symbol={symbol}
                accentColor={version.symbolInkOnLight}
                secondaryAccent={version.symbolSecondaryOnLight}
                inkColor="#161D28"
                mutedInkColor="#626E80"
                weight={weight}
                size="md"
                align="left"
                taglineLine1={data.taglineLine1}
                taglineLine2={data.taglineLine2}
              />
              <div className="sm:text-right text-xs text-[#626E80] space-y-0.5">
                <div className="font-mono font-bold text-sm text-[#161D28] tabular-nums">
                  PRESUPUESTO N° 0142
                </div>
                <div className="font-mono tabular-nums">{data.phone}</div>
                <div>{data.email}</div>
                <div>{data.instagram}</div>
              </div>
            </div>

            {/* Editable Client & Work Info */}
            <div
              className="my-6 rounded-xl p-4 grid grid-cols-1 sm:grid-cols-3 gap-3"
              style={{ backgroundColor: version.softSurfaceHex }}
            >
              <div>
                <label className="block text-[10px] font-semibold uppercase tracking-wider text-[#626E80] mb-1">
                  Cliente
                </label>
                <input
                  type="text"
                  value={data.budgetClient}
                  onChange={(e) => onChangeData({ ...data, budgetClient: e.target.value })}
                  className="w-full bg-white/75 rounded-md px-2.5 py-1.5 text-xs font-semibold text-[#161D28] border border-[#161D28]/10 focus:outline-2 focus:outline-[#161D28]"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-[10px] font-semibold uppercase tracking-wider text-[#626E80] mb-1">
                  Detalle de obra / trabajo
                </label>
                <input
                  type="text"
                  value={data.budgetProject}
                  onChange={(e) => onChangeData({ ...data, budgetProject: e.target.value })}
                  className="w-full bg-white/75 rounded-md px-2.5 py-1.5 text-xs font-semibold text-[#161D28] border border-[#161D28]/10 focus:outline-2 focus:outline-[#161D28]"
                />
              </div>
            </div>

            {/* Editable Line Items */}
            <div className="space-y-2.5">
              <div className="grid grid-cols-12 gap-3 text-[11px] font-semibold text-[#626E80] pb-2 border-b border-[#161D28]/10">
                <div className="col-span-8">Descripción del trabajo / materiales</div>
                <div className="col-span-3 text-right">Importe (ARS)</div>
                <div className="col-span-1 print:hidden" />
              </div>

              {data.budgetItems.map((item) => (
                <div key={item.id} className="grid grid-cols-12 gap-3 items-center">
                  <div className="col-span-8">
                    <input
                      type="text"
                      value={item.description}
                      onChange={(e) => updateBudgetItem(item.id, 'description', e.target.value)}
                      className="w-full rounded-lg bg-[#F6F8FA] px-3 py-2 text-xs text-[#161D28] border border-transparent focus:border-[#161D28]/25 focus:outline-none"
                    />
                  </div>
                  <div className="col-span-3">
                    <input
                      type="text"
                      inputMode="numeric"
                      value={item.amount}
                      onChange={(e) => updateBudgetItem(item.id, 'amount', e.target.value)}
                      className="w-full rounded-lg bg-[#F6F8FA] px-3 py-2 text-xs font-mono tabular-nums text-right font-semibold text-[#161D28] border border-transparent focus:border-[#161D28]/25 focus:outline-none"
                    />
                  </div>
                  <div className="col-span-1 flex justify-end print:hidden">
                    <button
                      type="button"
                      onClick={() => removeBudgetItem(item.id)}
                      aria-label="Quitar ítem"
                      className="p-1.5 text-[#626E80] hover:text-[#161D28] disabled:opacity-30 cursor-pointer"
                      disabled={data.budgetItems.length <= 1}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}

              <button
                type="button"
                onClick={addBudgetItem}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#234674] hover:underline mt-2 cursor-pointer print:hidden"
              >
                <Plus className="w-3.5 h-3.5" />
                Agregar ítem
              </button>
            </div>

            {/* Budget Footer & Total */}
            <div className="mt-8 pt-5 border-t border-[#161D28]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="text-xs text-[#626E80]">
                <input
                  type="text"
                  value={data.budgetValidity}
                  onChange={(e) => onChangeData({ ...data, budgetValidity: e.target.value })}
                  className="bg-transparent font-medium text-[#161D28] focus:outline-none border-b border-dashed border-[#161D28]/25 mr-2 w-28"
                />
                <span>· {data.zone}</span>
              </div>

              <div
                className="px-5 py-3 rounded-xl flex items-center justify-between gap-6"
                style={{ backgroundColor: version.primaryHex, color: version.inkOnPrimary }}
              >
                <span className="text-xs font-semibold uppercase tracking-wider">Total</span>
                <span className="font-mono tabular-nums text-xl font-bold">
                  {formatARS(budgetTotal)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeModalSpec && (
        <div
          className="fixed inset-0 z-50 bg-[#161D28]/75 backdrop-blur-xs flex items-center justify-center p-4 md:p-8"
          onClick={() => setSelectedPiece(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeModalSpec.title}
        >
          <div
            className="bg-[#F6F8FA] rounded-2xl max-w-4xl w-full p-6 md:p-8 border border-[#161D28]/15 shadow-xl max-h-[92vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <p className="text-xs font-mono tabular-nums text-[#626E80]">
                  {activeModalSpec.number} · {activeModalSpec.dimensions}
                </p>
                <h3 className="font-display text-2xl font-bold text-[#161D28] mt-0.5">
                  {activeModalSpec.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPiece(null)}
                aria-label="Cerrar vista ampliada"
                className="p-2.5 rounded-xl bg-white border border-[#161D28]/15 text-[#161D28] hover:bg-[#161D28] hover:text-white transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="rounded-2xl bg-white border border-[#161D28]/10 p-6 md:p-8">
              {selectedPiece === 'tarjeta' && renderCardPiece(true)}
              {selectedPiece === 'perfil' && renderProfilePiece(true)}
              {selectedPiece === 'story' && renderStoryPiece(true)}
              {selectedPiece === 'indumentaria' && renderApparelPiece(true)}
              {selectedPiece === 'vehiculo' && renderVehiclePiece(true)}
              {selectedPiece === 'calco' && renderStickerPiece(true)}
            </div>

            <p className="text-sm text-[#626E80] mt-5 leading-relaxed">{activeModalSpec.specs}</p>
          </div>
        </div>
      )}
    </section>
  );
};
