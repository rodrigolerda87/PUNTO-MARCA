import React from 'react';
import { SymbolStyleId, WordmarkWeight } from '../brand/brandConfig';

interface PuntoLogoProps {
  symbol?: SymbolStyleId;
  accentColor?: string;
  secondaryAccent?: string;
  inkColor?: string;
  mutedInkColor?: string;
  weight?: WordmarkWeight;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  align?: 'left' | 'center';
  showTaglines?: boolean;
  taglineLine1?: string;
  taglineLine2?: string;
  className?: string;
}

const SIZE_MAP = {
  xs: {
    word: 24,
    service: 6.5,
    author: 5.5,
    gap1: 3,
    gap2: 1.5,
  },
  sm: {
    word: 30,
    service: 7.5,
    author: 6.5,
    gap1: 4,
    gap2: 2,
  },
  md: {
    word: 44,
    service: 9.5,
    author: 8,
    gap1: 5,
    gap2: 2.5,
  },
  lg: {
    word: 64,
    service: 12.5,
    author: 10,
    gap1: 7,
    gap2: 3,
  },
  xl: {
    word: 84,
    service: 15,
    author: 11.5,
    gap1: 9,
    gap2: 4,
  },
};

export function SubtleSymbolMark({
  symbol,
  sizePx,
  strokeColor,
  accentColor,
  secondaryAccent,
}: {
  symbol: SymbolStyleId;
  sizePx: number;
  strokeColor: string;
  accentColor: string;
  secondaryAccent: string;
}) {
  if (symbol === 'nodo-electrico') {
    const dim = Math.round(sizePx * 1.12);
    const ty = Math.round(dim * 0.08);
    return (
      <svg
        width={dim}
        height={dim}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="inline-block shrink-0"
        style={{ verticalAlign: 'baseline', transform: `translateY(${ty}px)` }}
      >
        <path
          d="M17.8 7.6A7.6 7.6 0 1 0 19.6 12"
          stroke={secondaryAccent}
          strokeWidth={1.65}
          strokeLinecap="round"
        />
        <path
          d="M19.6 12H22.2"
          stroke={secondaryAccent}
          strokeWidth={1.65}
          strokeLinecap="round"
        />
        <circle cx="12" cy="12" r="4.8" fill={accentColor} />
      </svg>
    );
  }

  if (symbol === 'lamparita-monocroma') {
    const w = sizePx;
    const h = Math.round(sizePx * 1.28);
    const translateY = Math.round(h * 0.24);
    return (
      <svg
        width={w}
        height={h}
        viewBox="0 0 24 30"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="inline-block shrink-0"
        style={{ verticalAlign: 'baseline', transform: `translateY(${translateY}px)` }}
      >
        <path
          d="M12 4C7.9 4 4.7 7.1 4.7 11.1C4.7 13.6 6.1 15.6 7.9 17.1C8.6 17.6 9.1 18.4 9.2 19.3H14.8C14.9 18.4 15.4 17.6 16.1 17.1C17.9 15.6 19.3 13.6 19.3 11.1C19.3 7.1 16.1 4 12 4Z"
          fill={secondaryAccent}
          fillOpacity={0.22}
          stroke={accentColor}
          strokeWidth={1.7}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M10.4 11.8C10.7 10.7 11.3 10.1 12 10.1C12.7 10.1 13.3 10.7 13.6 11.8"
          stroke={accentColor}
          strokeWidth={1.35}
          strokeLinecap="round"
        />
        <path
          d="M9.6 21.8H14.4M10.4 24.4H13.6"
          stroke={accentColor}
          strokeWidth={1.7}
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (symbol === 'contacto-sutil') {
    const dim = Math.round(sizePx * 0.96);
    const ty = Math.round(dim * 0.06);
    return (
      <svg
        width={dim}
        height={dim}
        viewBox="0 0 22 22"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="inline-block shrink-0"
        style={{ verticalAlign: 'baseline', transform: `translateY(${ty}px)` }}
      >
        <path d="M16.4 5.6A7.6 7.6 0 0 0 5.6 16.4L16.4 5.6Z" fill={accentColor} />
        <path d="M7.2 17.8A7.6 7.6 0 0 0 17.8 7.2L7.2 17.8Z" fill={secondaryAccent} />
      </svg>
    );
  }

  // punto-luz (pastel filled minimalist bulb right at baseline)
  const w = sizePx;
  const h = Math.round(sizePx * 1.28);
  const translateY = Math.round(h * 0.24);
  return (
    <svg
      width={w}
      height={h}
      viewBox="0 0 24 30"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="inline-block shrink-0"
      style={{ verticalAlign: 'baseline', transform: `translateY(${translateY}px)` }}
    >
      <circle cx="12" cy="11.5" r="10.2" fill={secondaryAccent} fillOpacity={0.34} />
      <path
        d="M12 4C7.9 4 4.7 7.1 4.7 11.1C4.7 13.6 6.1 15.6 7.9 17.1C8.6 17.6 9.1 18.4 9.2 19.3H14.8C14.9 18.4 15.4 17.6 16.1 17.1C17.9 15.6 19.3 13.6 19.3 11.1C19.3 7.1 16.1 4 12 4Z"
        fill={secondaryAccent}
        fillOpacity={0.86}
        stroke={strokeColor}
        strokeWidth={1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10.2 11.8C10.5 10.6 11.2 10 12 10C12.8 10 13.5 10.6 13.8 11.8"
        stroke={strokeColor}
        strokeWidth={1.45}
        strokeLinecap="round"
      />
      <path
        d="M9.6 21.8H14.4M10.4 24.4H13.6"
        stroke={strokeColor}
        strokeWidth={1.75}
        strokeLinecap="round"
      />
    </svg>
  );
}

export const PuntoLogo: React.FC<PuntoLogoProps> = ({
  symbol = 'punto-luz',
  accentColor = '#161D28',
  secondaryAccent = '#FFD15C',
  inkColor = '#161D28',
  mutedInkColor = '#626E80',
  weight = 700,
  size = 'lg',
  align = 'center',
  showTaglines = true,
  taglineLine1 = 'Servicios Eléctricos',
  taglineLine2 = 'de Rodrigo Lerda',
  className = '',
}) => {
  const s = SIZE_MAP[size];
  const isCentered = align === 'center';
  const dotSymbolWidth = Math.max(7, Math.round(s.word * 0.235));

  return (
    <div
      className={`inline-flex flex-col ${isCentered ? 'items-center text-center' : 'items-start text-left'} select-none ${className}`}
    >
      <div className="relative inline-flex items-baseline">
        <span
          className="font-display tracking-[-0.035em] leading-none inline-block"
          style={{
            fontSize: `${s.word}px`,
            fontWeight: weight,
            color: inkColor,
          }}
        >
          <span>Punto</span>
          <span
            className="inline-block"
            style={{ marginLeft: `${Math.max(1, Math.round(s.word * 0.025))}px` }}
            aria-label="."
          >
            <SubtleSymbolMark
              symbol={symbol}
              sizePx={dotSymbolWidth}
              strokeColor={inkColor}
              accentColor={accentColor}
              secondaryAccent={secondaryAccent}
            />
          </span>
        </span>
      </div>

      {showTaglines && (
        <div
          className={`flex flex-col ${isCentered ? 'items-center' : 'items-start'}`}
          style={{ marginTop: `${s.gap1 + Math.round(s.word * 0.04)}px` }}
        >
          <span
            className="font-sans font-semibold tracking-[0.18em] uppercase leading-tight whitespace-nowrap"
            style={{
              fontSize: `${s.service}px`,
              color: inkColor,
            }}
          >
            {taglineLine1}
          </span>
          <span
            className="font-sans font-normal tracking-[0.03em] leading-tight whitespace-nowrap"
            style={{
              fontSize: `${s.author}px`,
              color: mutedInkColor,
              marginTop: `${s.gap2}px`,
            }}
          >
            {taglineLine2}
          </span>
        </div>
      )}
    </div>
  );
};

export function generateLogoSvgString({
  symbol,
  accentColor,
  secondaryAccent,
  inkColor,
  mutedInkColor,
  bgColor,
  weight,
  taglineLine1,
  taglineLine2,
}: {
  symbol: SymbolStyleId;
  accentColor: string;
  secondaryAccent: string;
  inkColor: string;
  mutedInkColor: string;
  bgColor: string;
  weight: WordmarkWeight;
  taglineLine1: string;
  taglineLine2: string;
}): string {
  const esc = (v: string) =>
    v.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  let symbolSvg = '';
  if (symbol === 'nodo-electrico') {
    symbolSvg = `
      <g transform="translate(279, 82)">
        <path d="M16 6.5A6.8 6.8 0 1 0 17.6 10.5" stroke="${secondaryAccent}" stroke-width="1.5" stroke-linecap="round" />
        <path d="M17.6 10.5H20" stroke="${secondaryAccent}" stroke-width="1.5" stroke-linecap="round" />
        <circle cx="10.8" cy="10.5" r="4.3" fill="${accentColor}" />
      </g>`;
  } else if (symbol === 'lamparita-monocroma') {
    symbolSvg = `
      <g transform="translate(279, 81)">
        <path d="M9.5 3.1C6.2 3.1 3.7 5.6 3.7 8.8C3.7 10.8 4.8 12.4 6.2 13.6C6.8 14 7.2 14.6 7.3 15.4H11.7C11.8 14.6 12.2 14 12.8 13.6C14.2 12.4 15.3 10.8 15.3 8.8C15.3 5.6 12.8 3.1 9.5 3.1Z" fill="${secondaryAccent}" fill-opacity="0.22" stroke="${accentColor}" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M8.1 9.4C8.3 8.4 8.9 7.9 9.5 7.9C10.1 7.9 10.7 8.4 10.9 9.4" stroke="${accentColor}" stroke-width="1.25" stroke-linecap="round" />
        <path d="M7.6 17.4H11.4M8.2 19.5H10.8" stroke="${accentColor}" stroke-width="1.65" stroke-linecap="round" />
      </g>`;
  } else if (symbol === 'contacto-sutil') {
    symbolSvg = `
      <g transform="translate(279, 82)">
        <path d="M14.5 4.8A6.8 6.8 0 0 0 4.8 14.5L14.5 4.8Z" fill="${accentColor}" />
        <path d="M6.2 15.8A6.8 6.8 0 0 0 15.8 6.2L6.2 15.8Z" fill="${secondaryAccent}" />
      </g>`;
  } else {
    symbolSvg = `
      <g transform="translate(279, 81)">
        <circle cx="9.5" cy="9" r="8.2" fill="${secondaryAccent}" fill-opacity="0.34" />
        <path d="M9.5 3.1C6.2 3.1 3.7 5.6 3.7 8.8C3.7 10.8 4.8 12.4 6.2 13.6C6.8 14 7.2 14.6 7.3 15.4H11.7C11.8 14.6 12.2 14 12.8 13.6C14.2 12.4 15.3 10.8 15.3 8.8C15.3 5.6 12.8 3.1 9.5 3.1Z" fill="${secondaryAccent}" fill-opacity="0.88" stroke="${inkColor}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M8.1 9.4C8.3 8.4 8.9 7.9 9.5 7.9C10.1 7.9 10.7 8.4 10.9 9.4" stroke="${inkColor}" stroke-width="1.3" stroke-linecap="round" />
        <path d="M7.6 17.4H11.4M8.2 19.5H10.8" stroke="${inkColor}" stroke-width="1.7" stroke-linecap="round" />
      </g>`;
  }

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="420" height="200" viewBox="0 0 420 200" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="420" height="200" rx="16" fill="${bgColor}" />
  <text x="200" y="98" text-anchor="middle" font-family="Outfit, 'Plus Jakarta Sans', system-ui, sans-serif" font-size="68" font-weight="${weight}" letter-spacing="-2.2" fill="${inkColor}">Punto</text>
  ${symbolSvg}
  <text x="210" y="130" text-anchor="middle" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="12.5" font-weight="600" letter-spacing="2.3" fill="${inkColor}">${esc(taglineLine1.toUpperCase())}</text>
  <text x="210" y="149" text-anchor="middle" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="10" font-weight="400" letter-spacing="0.3" fill="${mutedInkColor}">${esc(taglineLine2)}</text>
</svg>`;
}
