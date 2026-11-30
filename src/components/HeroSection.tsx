import { ArrowRight } from 'lucide-react';
import { BRAND_TAGLINE, IMAGES } from '../data/classyariData';
import { ResilientImage } from './ResilientImage';

const INSTITUTION_SEGMENTS = [
  {
    title: 'Schools',
    detail: 'ERP administration, parent portals, and 4K smart classrooms.',
  },
  {
    title: 'Colleges',
    detail: 'Digital podiums, lecture hall displays, and faculty workflows.',
  },
  {
    title: 'Universities',
    detail: 'Integrated campus software and multi-room AV infrastructure.',
  },
  {
    title: 'Coaching Institutes & Educators',
    detail: 'Teaching mobile apps, live classes, and video recording studios.',
  },
];

export function HeroSection() {
  return (
    <section id="home" className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-16 lg:pb-20">
        {/* Two-column editorial hero split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#0F766E] mb-4">
              {BRAND_TAGLINE}
            </p>

            <h1
              className="font-display font-bold text-[#0B2421] tracking-tight leading-[1.12] text-balance mb-5"
              style={{ fontSize: 'clamp(2.15rem, 3.6vw, 3.35rem)' }}
            >
              Building Smarter Schools. Empowering Better Education.
            </h1>

            <p className="text-base sm:text-lg text-slate-700 leading-relaxed mb-5 max-w-xl">
              From intelligent school management software to advanced smart classrooms and
              professional teaching studios, CLASSYARI brings complete technology solutions to the
              education industry.
            </p>

            <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed mb-8 max-w-xl border-t border-slate-200 pt-5">
              Technology should make education simpler, smarter and more accessible. CLASSYARI
              helps educational institutions adopt modern technology through software, digital
              learning applications and classroom infrastructure solutions.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#solutions"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B2421]"
              >
                Explore Our Solutions
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-[#0B2421] bg-white border border-slate-300 hover:border-[#0F766E] hover:text-[#0F766E] hover:bg-[#ECFDF5] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
              >
                Get Free Consultation
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col">
            <div className="relative flex-1 rounded-xl overflow-hidden border border-slate-200 bg-[#0B2421] shadow-sm flex flex-col min-h-[280px] sm:min-h-[360px]">
              <div className="flex-1 overflow-hidden">
                <ResilientImage
                  src={IMAGES.heroClassroom}
                  alt="Modern smart classroom equipped with an interactive digital flat panel and students learning"
                  fallbackTitle="Modern Smart Classroom Infrastructure"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="bg-[#0B2421] text-white px-5 py-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-teal-900/60">
                <span className="text-xs font-medium text-slate-200">
                  Interactive Smart Classroom &amp; Digital Campus Ecosystem
                </span>
                <span className="text-xs font-semibold text-[#6EE7B7]">
                  Software · App · Website · Smart Boards
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 4-column institutional alignment bar below the hero split */}
        <div className="mt-12 pt-8 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {INSTITUTION_SEGMENTS.map((segment) => (
            <div key={segment.title} className="space-y-1.5">
              <h2 className="font-display text-sm font-semibold text-[#0B2421]">
                {segment.title}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">{segment.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
