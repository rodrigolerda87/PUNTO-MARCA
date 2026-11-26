import React, { useState } from 'react';
import { Download, Grid } from 'lucide-react';
import {
  BRAND_VERSIONS,
  DEFAULT_BRAND_DATA,
  EditableBrandData,
  SymbolStyleId,
  VersionId,
  WordmarkWeight,
} from './brand/brandConfig';
import { BrandingPiecesSection } from './components/BrandingPiecesSection';
import { EditableDataPanel } from './components/EditableDataPanel';
import { generateLogoSvgString, PuntoLogo } from './components/PuntoLogo';
import { downloadSvgFile } from './utils/exportKit';

type StageSurface = 'blanco' | 'oscuro' | 'color';

export default function App() {
  const [activeVersionId, setActiveVersionId] = useState<VersionId>('amarillo-filamento');
  const [symbolOverride, setSymbolOverride] = useState<SymbolStyleId | null>(null);
  const [weight, setWeight] = useState<WordmarkWeight>(700);
  const [stageSurface, setStageSurface] = useState<StageSurface>('blanco');
  const [showGrid, setShowGrid] = useState<boolean>(false);
  const [brandData, setBrandData] = useState<EditableBrandData>(DEFAULT_BRAND_DATA);

  const activeVersion =
    BRAND_VERSIONS.find((v) => v.id === activeVersionId) ?? BRAND_VERSIONS[0];

  // Auto-select the version's tailored symbol unless manually overridden by user
  const activeSymbol: SymbolStyleId = symbolOverride ?? activeVersion.defaultSymbol;

  const handleSelectVersion = (id: VersionId) => {
    setActiveVersionId(id);
    setSymbolOverride(null);
  };

  const handleResetData = () => {
    setBrandData(DEFAULT_BRAND_DATA);
    setSymbolOverride(null);
    setWeight(700);
  };

  // Resolve stage surface colors
  const stageBg =
    stageSurface === 'blanco'
      ? '#FFFFFF'
      : stageSurface === 'oscuro'
        ? activeVersion.darkSurfaceHex
        : activeVersion.primaryHex;

  const stageIsDark =
    stageSurface === 'oscuro' ||
    (stageSurface === 'color' && activeVersion.inkOnPrimary === '#FFFFFF');

  const stageInk = stageIsDark ? '#FFFFFF' : '#161D28';
  const stageMutedInk = stageIsDark ? '#C5D0E0' : '#626E80';

  const stageSymbolPrimary = stageIsDark
    ? activeVersion.symbolInkOnDark
    : stageSurface === 'color'
      ? '#FFFFFF'
      : activeVersion.symbolInkOnLight;

  const stageSymbolSecondary = stageIsDark
    ? activeVersion.symbolSecondaryOnDark
    : stageSurface === 'color'
      ? '#161D28'
      : activeVersion.symbolSecondaryOnLight;

  const handleDownloadMainLogoSvg = () => {
    const svg = generateLogoSvgString({
      symbol: activeSymbol,
      accentColor: stageSymbolPrimary,
      secondaryAccent: stageSymbolSecondary,
      inkColor: stageInk,
      mutedInkColor: stageMutedInk,
      bgColor: stageBg,
      weight,
      taglineLine1: brandData.taglineLine1,
      taglineLine2: brandData.taglineLine2,
    });
    downloadSvgFile(svg, `punto-logo-${activeVersion.id}.svg`);
  };

  return (
    <div className="min-h-screen bg-[#F6F8FA] text-[#161D28] flex flex-col">
      {/* 3-Zone Top Navigation Bar */}
      <header className="sticky top-0 z-40 bg-[#F6F8FA]/92 backdrop-blur-md border-b border-[#161D28]/10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-8">
          <a
            href="#versiones"
            className="font-display text-xl font-bold tracking-tight text-[#161D28] whitespace-nowrap shrink-0"
          >
            Punto.
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#626E80]">
            <a href="#versiones" className="hover:text-[#161D28] transition-colors whitespace-nowrap shrink-0">
              5 Versiones
            </a>
            <a href="#editar" className="hover:text-[#161D28] transition-colors whitespace-nowrap shrink-0">
              Editar Datos
            </a>
            <a href="#piezas" className="hover:text-[#161D28] transition-colors whitespace-nowrap shrink-0">
              Piezas y Medidas
            </a>
            <a href="#presupuesto" className="hover:text-[#161D28] transition-colors whitespace-nowrap shrink-0">
              Presupuesto
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={handleDownloadMainLogoSvg}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#161D28] text-white text-xs font-semibold hover:bg-[#234674] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Descargar Logo SVG
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Section 01: 5 Locked Versions Master Studio */}
        <section id="versiones" className="py-12 md:py-16">
          <div className="max-w-6xl mx-auto px-6">
            {/* 5-Version Switcher Strip */}
            <div className="mb-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-4">
                <div>
                  <p className="text-sm font-medium text-[#626E80]">
                    01. Sistema de Marca · 5 Versiones Oficiales
                  </p>
                  <h1
                    className="font-display text-3xl md:text-4xl font-bold tracking-tight text-[#161D28] mt-1"
                    style={{ textWrap: 'balance' }}
                  >
                    Branding editable en tus cinco colores elegidos.
                  </h1>
                </div>
                <p className="text-xs text-[#626E80]">
                  3 Pasteles + 2 Azules Discretos · Todo el kit responde al color elegido
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                {BRAND_VERSIONS.map((v) => {
                  const isActive = v.id === activeVersionId;
                  return (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => handleSelectVersion(v.id)}
                      className={`text-left rounded-xl p-3 transition-all duration-150 cursor-pointer ${
                        isActive
                          ? 'bg-white ring-2 ring-[#161D28] shadow-sm'
                          : 'bg-white/75 border border-[#161D28]/12 hover:bg-white hover:border-[#161D28]/35'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <span
                          className="w-7 h-7 rounded-lg border border-black/10 shrink-0"
                          style={{ backgroundColor: v.primaryHex }}
                        />
                        <span className="font-mono text-[11px] tabular-nums text-[#626E80]">
                          {v.primaryHex}
                        </span>
                      </div>
                      <div className="font-display text-sm font-bold text-[#161D28] truncate">
                        {v.number}. {v.name}
                      </div>
                      <div className="text-[11px] text-[#626E80] mt-0.5">{v.family}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Version Hero Stage + 5-Version Side-by-Side Strip */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-7 flex flex-col">
                <div
                  className={`flex-1 rounded-2xl border border-[#161D28]/12 flex flex-col justify-between overflow-hidden transition-colors duration-200 min-h-[340px] ${
                    showGrid
                      ? stageIsDark
                        ? 'reticle-grid-dark'
                        : 'reticle-grid'
                      : ''
                  }`}
                  style={{ backgroundColor: stageBg }}
                >
                  <div
                    className={`px-6 py-3.5 flex items-center justify-between text-xs border-b ${
                      stageIsDark
                        ? 'border-white/10 text-white/75'
                        : 'border-[#161D28]/8 text-[#626E80]'
                    }`}
                  >
                    <span>
                      Versión {activeVersion.number} · {activeVersion.name}
                    </span>
                    <span className="font-mono tabular-nums">{stageBg}</span>
                  </div>

                  <div className="flex-1 flex items-center justify-center px-6 py-10">
                    <div
                      className={
                        showGrid
                          ? `p-6 border border-dashed ${
                              stageIsDark ? 'border-white/30' : 'border-[#161D28]/25'
                            }`
                          : ''
                      }
                    >
                      <PuntoLogo
                        symbol={activeSymbol}
                        accentColor={stageSymbolPrimary}
                        secondaryAccent={stageSymbolSecondary}
                        inkColor={stageInk}
                        mutedInkColor={stageMutedInk}
                        weight={weight}
                        size="xl"
                        align="center"
                        taglineLine1={brandData.taglineLine1}
                        taglineLine2={brandData.taglineLine2}
                      />
                    </div>
                  </div>

                  <div
                    className={`px-5 py-3 flex flex-wrap items-center justify-between gap-3 border-t ${
                      stageIsDark
                        ? 'border-white/10 bg-black/15'
                        : 'border-[#161D28]/8 bg-white/55'
                    }`}
                  >
                    <div className="flex items-center gap-1.5">
                      {(
                        [
                          { id: 'blanco', label: 'Blanco' },
                          { id: 'oscuro', label: 'Fondo Oscuro' },
                          { id: 'color', label: activeVersion.name },
                        ] as { id: StageSurface; label: string }[]
                      ).map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => setStageSurface(m.id)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                            stageSurface === m.id
                              ? stageIsDark
                                ? 'bg-white text-[#161D28]'
                                : 'bg-[#161D28] text-white'
                              : stageIsDark
                                ? 'text-white/75 hover:text-white hover:bg-white/10'
                                : 'text-[#626E80] hover:text-[#161D28] hover:bg-black/5'
                          }`}
                        >
                          {m.label}
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => setShowGrid((prev) => !prev)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                        showGrid
                          ? stageIsDark
                            ? 'bg-white text-[#161D28]'
                            : 'bg-[#161D28] text-white'
                          : stageIsDark
                            ? 'text-white/75 hover:text-white hover:bg-white/10'
                            : 'text-[#626E80] hover:text-[#161D28] hover:bg-black/5'
                      }`}
                    >
                      <Grid className="w-3.5 h-3.5" />
                      {showGrid ? 'Ocultar retícula' : 'Ver retícula'}
                    </button>
                  </div>
                </div>
              </div>

              {/* Right Column: Live 5-Version Comparison Stack */}
              <div className="lg:col-span-5 rounded-2xl border border-[#161D28]/12 bg-white p-5 flex flex-col justify-between">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-[#161D28]">
                    Vista rápida de las 5 versiones
                  </span>
                  <span className="text-[11px] text-[#626E80]">Clic para activar</span>
                </div>

                <div className="space-y-2.5 flex-1 flex flex-col justify-center">
                  {BRAND_VERSIONS.map((v) => {
                    const isSelected = v.id === activeVersionId;
                    const sym = symbolOverride ?? v.defaultSymbol;
                    return (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => handleSelectVersion(v.id)}
                        className={`w-full rounded-xl px-4 py-3 flex items-center justify-between gap-4 transition-all cursor-pointer ${
                          isSelected
                            ? 'ring-2 ring-[#161D28] bg-[#F6F8FA]'
                            : 'border border-[#161D28]/10 hover:border-[#161D28]/30 bg-white'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            className="w-4 h-10 rounded-md shrink-0 border border-black/10"
                            style={{ backgroundColor: v.primaryHex }}
                          />
                          <div className="text-left min-w-0">
                            <div className="font-display text-xs font-bold text-[#161D28]">
                              {v.number}. {v.name}
                            </div>
                            <div className="text-[11px] text-[#626E80] truncate">
                              {v.description}
                            </div>
                          </div>
                        </div>

                        <div className="shrink-0">
                          <PuntoLogo
                            symbol={sym}
                            accentColor={v.symbolInkOnLight}
                            secondaryAccent={v.symbolSecondaryOnLight}
                            inkColor="#161D28"
                            mutedInkColor="#626E80"
                            weight={weight}
                            size="xs"
                            align="left"
                            showTaglines={false}
                          />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 02: Live Editable Brand Info */}
        <EditableDataPanel
          data={brandData}
          onChangeData={setBrandData}
          symbol={activeSymbol}
          onChangeSymbol={(s) => setSymbolOverride(s)}
          weight={weight}
          onChangeWeight={setWeight}
          onReset={handleResetData}
        />

        {/* Section 03: All 7 Editable Deliverables with Dimensions */}
        <BrandingPiecesSection
          version={activeVersion}
          symbol={activeSymbol}
          weight={weight}
          data={brandData}
          onChangeData={setBrandData}
        />
      </main>

      <footer className="border-t border-[#161D28]/10 py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#626E80]">
          <span>Punto. · {brandData.taglineLine1} {brandData.taglineLine2}</span>
          <span>Kit editable en 5 versiones · Exportación SVG, PNG e impresión A4</span>
        </div>
      </footer>
    </div>
  );
}
