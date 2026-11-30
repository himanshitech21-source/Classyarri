import { ArrowUpRight } from 'lucide-react';
import { IMAGES } from '../data/classyariData';
import { ResilientImage } from './ResilientImage';

export function AboutSection() {
  return (
    <section id="about" className="bg-[#F4FBF8] border-b border-slate-200 py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left editorial column */}
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#0F766E] mb-3">
              About CLASSYARI
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#0B2421] tracking-tight text-balance mb-6">
              Who We Are
            </h2>

            <div className="space-y-4 text-[15px] sm:text-base text-slate-700 leading-relaxed">
              <p>
                CLASSYARI is an education technology solutions brand focused on transforming the
                way educational institutions operate, teach and manage their activities.
              </p>
              <p>
                We provide integrated solutions including school management software, teaching
                applications, interactive smart boards and professional teaching studio setups.
              </p>
              <p>
                Our objective is to help educational institutions adopt practical, reliable and
                affordable technology.
              </p>
            </div>

            <div className="mt-8 rounded-xl overflow-hidden border border-slate-200 bg-white">
              <ResilientImage
                src={IMAGES.aboutCampus}
                alt="School administrators and faculty collaborating on digital curriculum planning"
                fallbackTitle="Institutional Technology Collaboration"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
          </div>

          {/* Right structured pillars: Mission, Vision, Why Choose CLASSYARI */}
          <div className="lg:col-span-6 lg:pt-10 space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#0F766E] mb-2">
                01. Our Mission
              </p>
              <h3 className="font-display font-semibold text-xl text-[#0B2421] mb-3">
                Practical Digital Infrastructure for Every Campus
              </h3>
              <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                To equip schools, colleges, universities, coaching institutes, and individual
                educators with dependable management software, interactive classroom hardware, and
                recording studio environments that simplify everyday academic operations.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#0F766E] mb-2">
                02. Our Vision
              </p>
              <h3 className="font-display font-semibold text-xl text-[#0B2421] mb-3">
                Accessible, Unified Technology Across Indian Education
              </h3>
              <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                To bridge the gap between institutional administration and modern digital teaching
                so academic leaders and faculty can focus on student outcomes rather than
                fragmented tools and manual paperwork.
              </p>
            </div>

            <div className="bg-[#0B2421] text-white rounded-xl p-6 sm:p-8">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#6EE7B7] mb-2">
                03. Why Choose CLASSYARI
              </p>
              <h3 className="font-display font-semibold text-xl text-white mb-3">
                Software, Hardware &amp; Studio Execution Under One Roof
              </h3>
              <p className="text-sm sm:text-[15px] text-slate-300 leading-relaxed mb-5">
                Instead of coordinating separate software vendors, smart board suppliers, and
                audio-visual technicians, institutions work with a single accountable team from
                planning to installation and ongoing enquiry support.
              </p>
              <a
                href="#why-choose"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#6EE7B7] hover:text-white transition-colors"
              >
                Explore all institutional advantages
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
