import { BrandVersion, EditableBrandData, SymbolStyleId, WordmarkWeight } from '../brand/brandConfig';

export function downloadSvgFile(svgContent: string, filename: string) {
  const blob = new Blob([svgContent], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function downloadPngFromSvg(
  svgContent: string,
  width: number,
  height: number,
  filename: string
) {
  const img = new Image();
  const svgBlob = new Blob([svgContent], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(svgBlob);

  img.onload = () => {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.drawImage(img, 0, 0, width, height);
      canvas.toBlob((pngBlob) => {
        if (!pngBlob) return;
        const pngUrl = URL.createObjectURL(pngBlob);
        const link = document.createElement('a');
        link.href = pngUrl;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(pngUrl);
      }, 'image/png');
    }
    URL.revokeObjectURL(url);
  };
  img.src = url;
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function renderSymbolSvgGroup({
  symbol,
  x,
  y,
  scale,
  inkColor,
  primaryAccent,
  secondaryAccent,
}: {
  symbol: SymbolStyleId;
  x: number;
  y: number;
  scale: number;
  inkColor: string;
  primaryAccent: string;
  secondaryAccent: string;
}): string {
  if (symbol === 'nodo-electrico') {
    return `
      <g transform="translate(${x}, ${y}) scale(${scale})">
        <path d="M16 6.5A6.8 6.8 0 1 0 17.6 10.5" stroke="${secondaryAccent}" stroke-width="1.6" stroke-linecap="round" />
        <path d="M17.6 10.5H20.2" stroke="${secondaryAccent}" stroke-width="1.6" stroke-linecap="round" />
        <circle cx="10.8" cy="10.5" r="4.3" fill="${primaryAccent}" />
      </g>`;
  }
  if (symbol === 'lamparita-monocroma') {
    return `
      <g transform="translate(${x}, ${y - 1}) scale(${scale})">
        <path d="M9.5 3.1C6.2 3.1 3.7 5.6 3.7 8.8C3.7 10.8 4.8 12.4 6.2 13.6C6.8 14 7.2 14.6 7.3 15.4H11.7C11.8 14.6 12.2 14 12.8 13.6C14.2 12.4 15.3 10.8 15.3 8.8C15.3 5.6 12.8 3.1 9.5 3.1Z" fill="${secondaryAccent}" fill-opacity="0.22" stroke="${primaryAccent}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M8.1 9.4C8.3 8.4 8.9 7.9 9.5 7.9C10.1 7.9 10.7 8.4 10.9 9.4" stroke="${primaryAccent}" stroke-width="1.25" stroke-linecap="round" />
        <path d="M7.6 17.4H11.4M8.2 19.5H10.8" stroke="${primaryAccent}" stroke-width="1.7" stroke-linecap="round" />
      </g>`;
  }
  if (symbol === 'contacto-sutil') {
    return `
      <g transform="translate(${x}, ${y}) scale(${scale})">
        <path d="M14.5 4.8A6.8 6.8 0 0 0 4.8 14.5L14.5 4.8Z" fill="${primaryAccent}" />
        <path d="M6.2 15.8A6.8 6.8 0 0 0 15.8 6.2L6.2 15.8Z" fill="${secondaryAccent}" />
      </g>`;
  }
  return `
    <g transform="translate(${x}, ${y - 1}) scale(${scale})">
      <circle cx="9.5" cy="9" r="8.2" fill="${secondaryAccent}" fill-opacity="0.34" />
      <path d="M9.5 3.1C6.2 3.1 3.7 5.6 3.7 8.8C3.7 10.8 4.8 12.4 6.2 13.6C6.8 14 7.2 14.6 7.3 15.4H11.7C11.8 14.6 12.2 14 12.8 13.6C14.2 12.4 15.3 10.8 15.3 8.8C15.3 5.6 12.8 3.1 9.5 3.1Z" fill="${secondaryAccent}" fill-opacity="0.88" stroke="${inkColor}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M8.1 9.4C8.3 8.4 8.9 7.9 9.5 7.9C10.1 7.9 10.7 8.4 10.9 9.4" stroke="${inkColor}" stroke-width="1.3" stroke-linecap="round" />
      <path d="M7.6 17.4H11.4M8.2 19.5H10.8" stroke="${inkColor}" stroke-width="1.7" stroke-linecap="round" />
    </g>`;
}

export function buildCardFrontSvg(
  version: BrandVersion,
  symbol: SymbolStyleId,
  weight: WordmarkWeight,
  data: EditableBrandData
): string {
  const isLightFront = version.family === 'Pastel';
  const bg = isLightFront ? '#161D28' : version.primaryHex;
  const ink = '#FFFFFF';
  const mutedInk = '#C5D0E0';
  const frameStroke = version.family === 'Pastel' ? version.primaryHex : '#DCE6F2';
  const symPrimary = version.symbolInkOnDark;
  const symSecondary = version.symbolSecondaryOnDark;

  // 85 x 55 mm scaled cleanly at 10x -> 850 x 550
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="850" height="550" viewBox="0 0 850 550" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="850" height="550" fill="${bg}" />
  <!-- Marco sutil (inset 45px = 4.5mm) -->
  <rect x="42" y="42" width="766" height="466" rx="14" stroke="${frameStroke}" stroke-opacity="0.38" stroke-width="1.8" />
  <line x1="42" y1="88" x2="42" y2="62" stroke="${frameStroke}" stroke-width="2.5" />
  <line x1="808" y1="462" x2="808" y2="488" stroke="${frameStroke}" stroke-width="2.5" />
  <!-- Lockup central -->
  <text x="410" y="268" text-anchor="middle" font-family="Outfit, 'Plus Jakarta Sans', system-ui, sans-serif" font-size="94" font-weight="${weight}" letter-spacing="-3" fill="${ink}">Punto</text>
  ${renderSymbolSvgGroup({
    symbol,
    x: 522,
    y: 245,
    scale: 1.35,
    inkColor: ink,
    primaryAccent: symPrimary,
    secondaryAccent: symSecondary,
  })}
  <text x="425" y="312" text-anchor="middle" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="16" font-weight="600" letter-spacing="3.2" fill="${ink}">${escapeXml(data.taglineLine1.toUpperCase())}</text>
  <text x="425" y="338" text-anchor="middle" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="13.5" font-weight="400" fill="${mutedInk}">${escapeXml(data.taglineLine2)}</text>
</svg>`;
}

export function buildCardBackSvg(
  version: BrandVersion,
  data: EditableBrandData
): string {
  const accent = version.primaryHex;
  const barSecondary = version.family === 'Pastel' ? version.secondaryHex : version.secondaryHex;

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="850" height="550" viewBox="0 0 850 550" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="850" height="550" fill="#FFFFFF" />
  <rect x="42" y="42" width="766" height="466" rx="14" stroke="#161D28" stroke-opacity="0.14" stroke-width="1.5" />
  <rect x="42" y="42" width="766" height="12" fill="${accent}" />
  <text x="80" y="114" font-family="Outfit, system-ui, sans-serif" font-size="30" font-weight="700" fill="#161D28">${escapeXml(data.ownerName)}</text>
  <text x="80" y="142" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="15" font-weight="500" fill="#626E80">${escapeXml(data.zone)}</text>
  <line x1="80" y1="170" x2="770" y2="170" stroke="#161D28" stroke-opacity="0.1" stroke-width="1.5" />
  <text x="80" y="212" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="13" font-weight="700" letter-spacing="1.6" fill="#626E80">SERVICIOS</text>
  ${data.services
    .map(
      (srv, idx) => `
    <circle cx="88" cy="${244 + idx * 38}" r="4.5" fill="${accent}" />
    <text x="106" y="${249 + idx * 38}" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="17" font-weight="500" fill="#161D28">${escapeXml(srv)}</text>`
    )
    .join('')}
  <text x="480" y="212" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="13" font-weight="700" letter-spacing="1.6" fill="#626E80">CONTACTO Y REDES</text>
  <rect x="480" y="232" width="290" height="156" rx="12" fill="${version.softSurfaceHex}" />
  <text x="504" y="272" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="13" font-weight="600" fill="#626E80">WhatsApp / Teléfono</text>
  <text x="504" y="296" font-family="'JetBrains Mono', monospace" font-size="18" font-weight="600" fill="#161D28">${escapeXml(data.phone)}</text>
  <text x="504" y="330" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="13" font-weight="600" fill="#626E80">Instagram · Email</text>
  <text x="504" y="352" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="15" font-weight="600" fill="#161D28">${escapeXml(data.instagram)}</text>
  <text x="504" y="373" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="13" font-weight="400" fill="#49566B">${escapeXml(data.email)}</text>
  <rect x="80" y="458" width="690" height="4" rx="2" fill="${barSecondary}" />
</svg>`;
}

export function buildAvatarSvg(
  version: BrandVersion,
  symbol: SymbolStyleId,
  weight: WordmarkWeight,
  data: EditableBrandData,
  bgType: 'light' | 'dark' | 'version'
): string {
  const bg =
    bgType === 'light'
      ? '#FFFFFF'
      : bgType === 'dark'
        ? version.darkSurfaceHex
        : version.primaryHex;
  const isDarkBg =
    bgType === 'dark' || (bgType === 'version' && version.inkOnPrimary === '#FFFFFF');
  const ink = isDarkBg ? '#FFFFFF' : '#161D28';
  const mutedInk = isDarkBg ? '#C5D0E0' : '#49566B';
  const symPrimary = isDarkBg
    ? version.symbolInkOnDark
    : bgType === 'version'
      ? '#FFFFFF'
      : version.symbolInkOnLight;
  const symSecondary = isDarkBg
    ? version.symbolSecondaryOnDark
    : bgType === 'version'
      ? '#161D28'
      : version.symbolSecondaryOnLight;

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="1080" height="1080" viewBox="0 0 1080 1080" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="1080" height="1080" fill="${bg}" />
  <circle cx="540" cy="540" r="465" stroke="${ink}" stroke-opacity="0.12" stroke-width="4" />
  <text x="515" y="535" text-anchor="middle" font-family="Outfit, 'Plus Jakarta Sans', system-ui, sans-serif" font-size="180" font-weight="${weight}" letter-spacing="-6" fill="${ink}">Punto</text>
  ${renderSymbolSvgGroup({
    symbol,
    x: 730,
    y: 490,
    scale: 2.6,
    inkColor: ink,
    primaryAccent: symPrimary,
    secondaryAccent: symSecondary,
  })}
  <text x="540" y="618" text-anchor="middle" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="28" font-weight="600" letter-spacing="6" fill="${ink}">${escapeXml(data.taglineLine1.toUpperCase())}</text>
  <text x="540" y="662" text-anchor="middle" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="24" font-weight="400" fill="${mutedInk}">${escapeXml(data.taglineLine2)}</text>
</svg>`;
}

export function buildStorySvg(
  version: BrandVersion,
  symbol: SymbolStyleId,
  weight: WordmarkWeight,
  data: EditableBrandData
): string {
  const isPastel = version.family === 'Pastel';
  const bg = isPastel ? '#161D28' : version.primaryHex;
  const cardBg = isPastel ? version.primaryHex : '#FFFFFF';
  const cardInk = '#161D28';

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="1080" height="1920" viewBox="0 0 1080 1920" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="1080" height="1920" fill="${bg}" />
  <rect x="64" y="64" width="952" height="1792" rx="36" stroke="#FFFFFF" stroke-opacity="0.16" stroke-width="2" />
  <text x="515" y="340" text-anchor="middle" font-family="Outfit, system-ui, sans-serif" font-size="120" font-weight="${weight}" letter-spacing="-4" fill="#FFFFFF">Punto</text>
  ${renderSymbolSvgGroup({
    symbol,
    x: 660,
    y: 310,
    scale: 1.75,
    inkColor: '#FFFFFF',
    primaryAccent: version.symbolInkOnDark,
    secondaryAccent: version.symbolSecondaryOnDark,
  })}
  <text x="540" y="395" text-anchor="middle" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="22" font-weight="600" letter-spacing="4" fill="#FFFFFF">${escapeXml(data.taglineLine1.toUpperCase())}</text>
  <text x="540" y="432" text-anchor="middle" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="19" font-weight="400" fill="#C5D0E0">${escapeXml(data.taglineLine2)}</text>
  <rect x="110" y="560" width="860" height="720" rx="32" fill="${cardBg}" />
  <text x="170" y="670" font-family="Outfit, system-ui, sans-serif" font-size="54" font-weight="700" fill="${cardInk}">${escapeXml(data.storyHeadline.slice(0, 34))}</text>
  <text x="170" y="736" font-family="Outfit, system-ui, sans-serif" font-size="54" font-weight="700" fill="${cardInk}">${escapeXml(data.storyHeadline.slice(34, 72))}</text>
  <text x="170" y="830" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="30" font-weight="400" fill="#3A4354">${escapeXml(data.storyBody.slice(0, 48))}</text>
  <text x="170" y="874" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="30" font-weight="400" fill="#3A4354">${escapeXml(data.storyBody.slice(48, 96))}</text>
  ${data.services
    .map(
      (s, i) => `
    <circle cx="182" cy="${975 + i * 64}" r="7" fill="#161D28" />
    <text x="208" y="${984 + i * 64}" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="27" font-weight="600" fill="#161D28">${escapeXml(s)}</text>`
    )
    .join('')}
  <rect x="180" y="1410" width="720" height="180" rx="28" fill="#FFFFFF" />
  <text x="540" y="1484" text-anchor="middle" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="26" font-weight="700" fill="#161D28">${escapeXml(data.storyCta)}</text>
  <text x="540" y="1538" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="34" font-weight="600" fill="#161D28">${escapeXml(data.phone)}</text>
  <text x="540" y="1680" text-anchor="middle" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="24" font-weight="500" fill="#C5D0E0">${escapeXml(data.instagram)} · ${escapeXml(data.zone)}</text>
</svg>`;
}

export function buildBreakerStickerSvg(
  version: BrandVersion,
  symbol: SymbolStyleId,
  weight: WordmarkWeight,
  data: EditableBrandData
): string {
  // 70 x 45 mm at 10x -> 700 x 450
  const headerBg = version.primaryHex;
  const headerInk = version.inkOnPrimary;

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="700" height="450" viewBox="0 0 700 450" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect x="6" y="6" width="688" height="438" rx="30" fill="#FFFFFF" stroke="#161D28" stroke-width="6" />
  <path d="M6 36C6 19.4315 19.4315 6 36 6H664C680.569 6 694 19.4315 694 36V102H6V36Z" fill="${headerBg}" />
  <line x1="6" y1="102" x2="694" y2="102" stroke="#161D28" stroke-width="4" />
  <text x="42" y="66" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="24" font-weight="700" letter-spacing="2" fill="${headerInk}">TABLERO VERIFICADO</text>
  <rect x="556" y="32" width="102" height="42" rx="8" fill="${version.softSurfaceHex}" />
  <text x="607" y="61" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="20" font-weight="700" fill="#161D28">220V</text>
  <text x="42" y="230" font-family="Outfit, system-ui, sans-serif" font-size="78" font-weight="${weight}" letter-spacing="-2.5" fill="#161D28">Punto</text>
  ${renderSymbolSvgGroup({
    symbol,
    x: 244,
    y: 210,
    scale: 1.15,
    inkColor: '#161D28',
    primaryAccent: version.symbolInkOnLight,
    secondaryAccent: version.symbolSecondaryOnLight,
  })}
  <text x="42" y="270" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="16" font-weight="600" letter-spacing="2.6" fill="#161D28">${escapeXml(data.taglineLine1.toUpperCase())}</text>
  <text x="42" y="295" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="14" font-weight="400" fill="#626E80">${escapeXml(data.taglineLine2)}</text>
  <line x1="42" y1="334" x2="658" y2="334" stroke="#161D28" stroke-opacity="0.14" stroke-width="2" />
  <text x="42" y="378" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="16" font-weight="600" fill="#626E80">Asistencia y Urgencias</text>
  <text x="658" y="382" text-anchor="end" font-family="'JetBrains Mono', monospace" font-size="26" font-weight="700" fill="#161D28">${escapeXml(data.phone)}</text>
</svg>`;
}
