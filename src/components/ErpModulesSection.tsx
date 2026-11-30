import { useState } from 'react';
import {
  Building2,
  Check,
  Cloud,
  DatabaseBackup,
  Headset,
  KeyRound,
  MessageSquare,
  ShieldCheck,
  Smartphone,
  TrendingUp,
  X,
  Zap,
} from 'lucide-react';
import {
  ERP_MODULE_CATEGORIES,
  PLATFORM_HIGHLIGHTS,
  WITH_CLASSYARI,
  WITHOUT_CLASSYARI,
} from '../data/classyariData';

const HIGHLIGHT_ICONS = {
  cloud: Cloud,
  secure: ShieldCheck,
  fast: Zap,
  scalable: TrendingUp,
  mobile: Smartphone,
  backup: DatabaseBackup,
  branch: Building2,
  rbac: KeyRound,
  whatsapp: MessageSquare,
  support: Headset,
} as const;

export function ErpModulesSection() {
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('all');

  const visibleCategories =
    selectedCategoryId === 'all'
      ? ERP_MODULE_CATEGORIES
      : ERP_MODULE_CATEGORIES.filter((cat) => cat.id === selectedCategoryId);

  return (
    <section id="erp-modules" className="bg-white border-b border-slate-200 py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* 50+ Modules Complete Education ERP */}
        <div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#0F766E] mb-3">
                50+ Modules · Complete Education ERP
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#0B2421] tracking-tight text-balance mb-3">
                Every Academic, Finance, Exam &amp; Admin Tool in One Platform
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Explore how CLASSYARI unifies daily school and college operations across five
                dedicated module suites.
              </p>
            </div>

            {/* Category Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter ERP modules by suite"
              className="flex flex-wrap gap-2"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedCategoryId === 'all'}
                onClick={() => setSelectedCategoryId('all')}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[38px] ${
                  selectedCategoryId === 'all'
                    ? 'bg-[#0B2421] text-white'
                    : 'bg-[#F4FBF8] text-slate-700 hover:bg-[#ECFDF5]'
                }`}
              >
                All Suites (50)
              </button>
              {ERP_MODULE_CATEGORIES.map((category) => {
                const isActive = selectedCategoryId === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedCategoryId(category.id)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[38px] ${
                      isActive
                        ? 'bg-[#0F766E] text-white'
                        : 'bg-[#F4FBF8] text-slate-700 hover:bg-[#ECFDF5]'
                    }`}
                  >
                    {category.title}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-8">
            {visibleCategories.map((category) => (
              <div
                key={category.id}
                className="bg-[#F4FBF8] border border-slate-200 rounded-xl p-5 sm:p-6"
              >
                <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-slate-200">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-semibold text-[#0F766E] tabular-nums">
                      {category.number}.
                    </span>
                    <h3 className="font-display font-bold text-lg text-[#0B2421]">
                      {category.title}
                    </h3>
                  </div>
                  <span className="text-xs font-medium text-slate-500 font-mono tabular-nums">
                    {category.modules.length} Modules
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                  {category.modules.map((mod) => (
                    <div
                      key={mod}
                      className="bg-white border border-slate-200 hover:border-[#0F766E]/50 hover:bg-[#ECFDF5] hover:text-[#0F766E] rounded-lg px-3.5 py-3 text-[13px] font-medium text-[#0B2421] transition-colors flex items-center justify-between gap-2"
                    >
                      <span>{mod}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Without CLASSYARI vs With CLASSYARI Comparison */}
        <div className="pt-14 border-t border-slate-200">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#0F766E] mb-3">
              Institutional Transformation
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#0B2421] tracking-tight text-balance">
              Manual Operations vs. Connected Digital Campus
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {/* WITHOUT CLASSYARI */}
            <div className="bg-[#FFF7F7] border border-red-200 rounded-xl p-6 sm:p-8">
              <div className="flex items-center justify-between gap-3 pb-4 mb-5 border-b border-red-200/80">
                <h3 className="font-display font-bold text-sm uppercase tracking-wider text-[#B91C1C]">
                  Without CLASSYARI
                </h3>
                <span className="text-xs font-medium text-[#B91C1C]">Legacy Fragmented Work</span>
              </div>
              <ul className="space-y-3">
                {WITHOUT_CLASSYARI.map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-3 bg-white border border-red-100 rounded-lg px-4 py-3 text-sm text-[#0B2421]"
                  >
                    <X className="w-4 h-4 text-[#DC2626] shrink-0" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* WITH CLASSYARI */}
            <div className="bg-[#F0FDF7] border border-emerald-200 rounded-xl p-6 sm:p-8">
              <div className="flex items-center justify-between gap-3 pb-4 mb-5 border-b border-emerald-200/80">
                <h3 className="font-display font-bold text-sm uppercase tracking-wider text-[#047857]">
                  With CLASSYARI
                </h3>
                <span className="text-xs font-medium text-[#047857]">
                  Unified Digital Ecosystem
                </span>
              </div>
              <ul className="space-y-3">
                {WITH_CLASSYARI.map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-3 bg-white border border-emerald-100 rounded-lg px-4 py-3 text-sm font-medium text-[#0B2421]"
                  >
                    <Check className="w-4 h-4 text-[#059669] shrink-0" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Core Platform Architecture Capabilities (10-Tile Grid) */}
        <div className="pt-14 border-t border-slate-200">
          <div className="max-w-2xl mb-8">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#0F766E] mb-2">
              Platform Architecture
            </p>
            <h3 className="font-display font-bold text-2xl text-[#0B2421] tracking-tight">
              Built for Speed, Security &amp; Multi-Campus Scale
            </h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {PLATFORM_HIGHLIGHTS.map((item) => {
              const Icon = HIGHLIGHT_ICONS[item.id];
              return (
                <div
                  key={item.id}
                  className="bg-[#F4FBF8] border border-slate-200 rounded-xl p-5 flex flex-col items-center text-center gap-3"
                >
                  <span className="w-10 h-10 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-[#0F766E]">
                    <Icon className="w-5 h-5" />
                  </span>
                  <span className="font-display font-semibold text-sm text-[#0B2421]">
                    {item.title}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
