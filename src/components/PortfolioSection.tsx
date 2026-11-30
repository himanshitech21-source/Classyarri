import { useState } from 'react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_ITEMS,
  PortfolioCategory,
  PortfolioItem,
  buildWhatsAppUrl,
} from '../data/classyariData';
import { ResilientImage } from './ResilientImage';
import { ArrowUpRight } from 'lucide-react';

function PortfolioVisual({ item }: { item: PortfolioItem }) {
  if (item.visualType === 'photo' && item.image) {
    return (
      <div className="aspect-[4/3] w-full overflow-hidden bg-[#0B2421] border-b border-slate-200">
        <ResilientImage
          src={item.image}
          alt={`${item.title} — ${item.label}`}
          fallbackTitle={item.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </div>
    );
  }

  if (item.visualType === 'erp-ui') {
    return (
      <div className="aspect-[4/3] w-full bg-[#0B2421] p-5 flex flex-col justify-between border-b border-slate-200 text-white">
        <div className="flex items-center justify-between text-[11px] text-slate-300 border-b border-teal-900/60 pb-2.5">
          <span className="font-display font-semibold text-white">CLASSYARI School ERP</span>
          <span className="font-mono text-[#6EE7B7]">Sample Interface</span>
        </div>
        <div className="grid grid-cols-3 gap-2.5 my-3">
          <div className="bg-[#133632] border border-teal-900/60 rounded-md p-2.5">
            <p className="text-[10px] text-slate-300">Admissions</p>
            <p className="font-mono text-sm font-semibold tabular-nums mt-0.5">Auto ID</p>
          </div>
          <div className="bg-[#133632] border border-teal-900/60 rounded-md p-2.5">
            <p className="text-[10px] text-slate-300">Fee Ledger</p>
            <p className="font-mono text-sm font-semibold tabular-nums mt-0.5">Online</p>
          </div>
          <div className="bg-[#133632] border border-teal-900/60 rounded-md p-2.5">
            <p className="text-[10px] text-slate-300">Portals</p>
            <p className="font-mono text-sm font-semibold tabular-nums mt-0.5">5 Roles</p>
          </div>
        </div>
        <div className="bg-white/5 border border-teal-900/60 rounded-md p-3 space-y-1.5">
          <div className="flex justify-between text-[11px]">
            <span className="text-slate-300">Admin · Teacher · Accountant</span>
            <span className="text-[#6EE7B7]">Active</span>
          </div>
          <div className="flex justify-between text-[11px]">
            <span className="text-slate-300">Parent · Student Portals</span>
            <span className="text-[#6EE7B7]">Mobile Ready</span>
          </div>
        </div>
      </div>
    );
  }

  if (item.visualType === 'mobile-ui') {
    return (
      <div className="aspect-[4/3] w-full bg-[#EBF7F3] p-5 flex items-center justify-center border-b border-slate-200">
        <div className="w-full max-w-[260px] bg-white border border-slate-300 rounded-xl p-4 space-y-3">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2">
            <span className="font-display font-semibold text-xs text-[#0B2421]">
              Teaching App Layout
            </span>
            <span className="text-[10px] font-medium text-[#0F766E]">Sample UI</span>
          </div>
          <div className="bg-[#0B2421] text-white rounded-lg p-3">
            <p className="text-[10px] text-[#6EE7B7]">Live &amp; Recorded</p>
            <p className="text-xs font-semibold mt-0.5">Batch Classroom Stream</p>
          </div>
          <div className="grid grid-cols-2 gap-2 text-[11px]">
            <div className="bg-[#F4FBF8] border border-slate-200 rounded-md p-2 text-[#0B2421] font-medium">
              PDF Notes
            </div>
            <div className="bg-[#F4FBF8] border border-slate-200 rounded-md p-2 text-[#0B2421] font-medium">
              Online Tests
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="aspect-[4/3] w-full bg-[#F4FBF8] p-5 flex flex-col justify-between border-b border-slate-200">
      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden h-full flex flex-col">
        <div className="bg-[#0B2421] px-3.5 py-2 flex items-center justify-between text-white">
          <span className="text-[11px] font-display font-semibold">Institution Web Portal</span>
          <span className="text-[10px] text-slate-300">Sample Design</span>
        </div>
        <div className="p-4 flex-1 flex flex-col justify-between">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-[#0F766E]">
              Admissions &amp; Academics
            </p>
            <p className="font-display font-bold text-sm text-[#0B2421] mt-1">
              Responsive Campus Portal Architecture
            </p>
          </div>
          <div className="grid grid-cols-3 gap-2 pt-3 border-t border-slate-100 text-[10px] text-slate-600">
            <span className="bg-[#F4FBF8] p-2 rounded border border-slate-200 text-center">
              Online Form
            </span>
            <span className="bg-[#F4FBF8] p-2 rounded border border-slate-200 text-center">
              Circulars
            </span>
            <span className="bg-[#F4FBF8] p-2 rounded border border-slate-200 text-center">
              Portal Login
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function PortfolioSection() {
  const [selectedCategory, setSelectedCategory] = useState<PortfolioCategory>('All');

  const filteredItems =
    selectedCategory === 'All'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <section id="portfolio" className="bg-white border-b border-slate-200 py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#0F766E] mb-3">
              Portfolio &amp; Sample Architecture
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#0B2421] tracking-tight text-balance mb-3">
              Concept Projects &amp; Sample Institutional Designs
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Representative system layouts, smart classroom integrations, and studio configurations
              illustrating how CLASSYARI deploys solutions across academic environments.
            </p>
          </div>
        </div>

        {/* Category Filter Buttons */}
        <div
          role="tablist"
          aria-label="Filter portfolio projects by category"
          className="flex flex-wrap gap-2 mb-10 pb-6 border-b border-slate-200"
        >
          {PORTFOLIO_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-2 focus-visible:outline-[#0F766E] ${
                  isActive
                    ? 'bg-[#0B2421] text-white'
                    : 'bg-[#F4FBF8] text-slate-700 hover:bg-[#ECFDF5]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className="group bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between transition-colors hover:border-slate-300"
            >
              <div>
                <PortfolioVisual item={item} />

                <div className="p-6">
                  {/* Unboxed metadata line per Zero-Pill discipline */}
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-2.5">
                    <span className="font-medium text-[#0F766E]">{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-medium text-slate-700">{item.label}</span>
                  </div>

                  <h3 className="font-display font-semibold text-lg text-[#0B2421] leading-snug mb-2.5">
                    {item.title}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed mb-4">{item.summary}</p>

                  <div className="text-xs text-slate-500 pt-3 border-t border-slate-100">
                    <span className="font-semibold text-[#0B2421]">Scope: </span>
                    {item.deliverables.join(' · ')}
                  </div>
                </div>
              </div>

              <div className="px-6 pb-5 pt-1 flex items-center justify-between text-xs">
                <span className="text-slate-500">{item.institutionType}</span>
                <a
                  href={buildWhatsAppUrl(
                    `Hello CLASSYARI, I would like to discuss a project similar to: ${item.title} (${item.category}).`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#0F766E] hover:text-[#115E59] whitespace-nowrap"
                >
                  Discuss Setup
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
