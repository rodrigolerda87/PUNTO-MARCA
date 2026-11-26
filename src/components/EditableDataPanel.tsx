import React from 'react';
import { RotateCcw } from 'lucide-react';
import {
  EditableBrandData,
  SYMBOL_OPTIONS,
  SymbolStyleId,
  WordmarkWeight,
} from '../brand/brandConfig';

interface EditableDataPanelProps {
  data: EditableBrandData;
  onChangeData: (next: EditableBrandData) => void;
  symbol: SymbolStyleId;
  onChangeSymbol: (s: SymbolStyleId) => void;
  weight: WordmarkWeight;
  onChangeWeight: (w: WordmarkWeight) => void;
  onReset: () => void;
}

export const EditableDataPanel: React.FC<EditableDataPanelProps> = ({
  data,
  onChangeData,
  symbol,
  onChangeSymbol,
  weight,
  onChangeWeight,
  onReset,
}) => {
  const updateField = <K extends keyof EditableBrandData>(
    key: K,
    value: EditableBrandData[K]
  ) => {
    onChangeData({ ...data, [key]: value });
  };

  const updateService = (index: number, value: string) => {
    const nextServices = [...data.services] as [string, string, string, string];
    nextServices[index] = value;
    updateField('services', nextServices);
  };

  return (
    <section id="editar" className="py-12 md:py-16 border-t border-[#161D28]/10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="rounded-2xl bg-white border border-[#161D28]/12 p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#161D28]/10">
            <div>
              <p className="text-sm font-medium text-[#626E80] mb-1">
                02. Editor en Vivo · Branding Editable
              </p>
              <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-[#161D28]">
                Modificá tus datos y mirá cómo cambian todas las piezas.
              </h2>
            </div>
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[#161D28]/15 text-xs font-medium text-[#626E80] hover:text-[#161D28] hover:border-[#161D28]/35 transition-colors whitespace-nowrap shrink-0 self-start md:self-auto cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Restaurar textos iniciales
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6">
            {/* Contact & Identity */}
            <div className="lg:col-span-4 space-y-4">
              <div className="text-xs font-semibold text-[#161D28]">
                Identidad y contacto
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="ed-owner" className="block text-[11px] font-medium text-[#626E80] mb-1">
                    Titular
                  </label>
                  <input
                    id="ed-owner"
                    type="text"
                    value={data.ownerName}
                    onChange={(e) => updateField('ownerName', e.target.value)}
                    className="w-full rounded-lg bg-[#F6F8FA] border border-[#161D28]/12 px-3 py-2 text-xs text-[#161D28] focus:outline-2 focus:outline-[#161D28]"
                  />
                </div>
                <div>
                  <label htmlFor="ed-phone" className="block text-[11px] font-medium text-[#626E80] mb-1">
                    Teléfono / WhatsApp
                  </label>
                  <input
                    id="ed-phone"
                    type="text"
                    value={data.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    className="w-full rounded-lg bg-[#F6F8FA] border border-[#161D28]/12 px-3 py-2 text-xs font-mono text-[#161D28] focus:outline-2 focus:outline-[#161D28]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="ed-ig" className="block text-[11px] font-medium text-[#626E80] mb-1">
                    Instagram / Redes
                  </label>
                  <input
                    id="ed-ig"
                    type="text"
                    value={data.instagram}
                    onChange={(e) => updateField('instagram', e.target.value)}
                    className="w-full rounded-lg bg-[#F6F8FA] border border-[#161D28]/12 px-3 py-2 text-xs text-[#161D28] focus:outline-2 focus:outline-[#161D28]"
                  />
                </div>
                <div>
                  <label htmlFor="ed-email" className="block text-[11px] font-medium text-[#626E80] mb-1">
                    Email
                  </label>
                  <input
                    id="ed-email"
                    type="email"
                    value={data.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    className="w-full rounded-lg bg-[#F6F8FA] border border-[#161D28]/12 px-3 py-2 text-xs text-[#161D28] focus:outline-2 focus:outline-[#161D28]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="ed-zone" className="block text-[11px] font-medium text-[#626E80] mb-1">
                  Zona / Matrícula
                </label>
                <input
                  id="ed-zone"
                  type="text"
                  value={data.zone}
                  onChange={(e) => updateField('zone', e.target.value)}
                  className="w-full rounded-lg bg-[#F6F8FA] border border-[#161D28]/12 px-3 py-2 text-xs text-[#161D28] focus:outline-2 focus:outline-[#161D28]"
                />
              </div>
            </div>

            {/* Services for Card Back & Story */}
            <div className="lg:col-span-4 space-y-4">
              <div className="text-xs font-semibold text-[#161D28]">
                Servicios (dorso de tarjeta y story)
              </div>
              <div className="space-y-2.5">
                {data.services.map((service, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <span className="font-mono text-[11px] text-[#626E80] w-5 shrink-0 tabular-nums">
                      0{idx + 1}
                    </span>
                    <input
                      type="text"
                      aria-label={`Servicio ${idx + 1}`}
                      value={service}
                      onChange={(e) => updateService(idx, e.target.value)}
                      className="w-full rounded-lg bg-[#F6F8FA] border border-[#161D28]/12 px-3 py-2 text-xs text-[#161D28] focus:outline-2 focus:outline-[#161D28]"
                    />
                  </div>
                ))}
              </div>
              <div>
                <label htmlFor="ed-story-h" className="block text-[11px] font-medium text-[#626E80] mb-1">
                  Titular Story de Instagram
                </label>
                <input
                  id="ed-story-h"
                  type="text"
                  value={data.storyHeadline}
                  onChange={(e) => updateField('storyHeadline', e.target.value)}
                  className="w-full rounded-lg bg-[#F6F8FA] border border-[#161D28]/12 px-3 py-2 text-xs text-[#161D28] focus:outline-2 focus:outline-[#161D28]"
                />
              </div>
            </div>

            {/* Symbol & Typography Controls */}
            <div className="lg:col-span-4 space-y-4">
              <div className="text-xs font-semibold text-[#161D28]">
                Símbolo del punto y peso
              </div>
              <div className="space-y-1.5">
                {SYMBOL_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onChangeSymbol(opt.id)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-xs transition-colors cursor-pointer ${
                      symbol === opt.id
                        ? 'bg-[#161D28] text-white font-medium'
                        : 'bg-[#F6F8FA] text-[#626E80] hover:text-[#161D28]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span>{opt.label}</span>
                    </div>
                  </button>
                ))}
              </div>

              <div>
                <div className="text-[11px] font-medium text-[#626E80] mb-1.5">
                  Grosor de “Punto.”
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => onChangeWeight(600)}
                    className={`px-3 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                      weight === 600
                        ? 'bg-[#161D28] text-white'
                        : 'bg-[#F6F8FA] text-[#626E80] hover:text-[#161D28]'
                    }`}
                  >
                    Medio (600)
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeWeight(700)}
                    className={`px-3 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                      weight === 700
                        ? 'bg-[#161D28] text-white'
                        : 'bg-[#F6F8FA] text-[#626E80] hover:text-[#161D28]'
                    }`}
                  >
                    Fuerte (700)
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
