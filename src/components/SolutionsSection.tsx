import { useState } from 'react';
import {
  ArrowRight,
  Check,
  MonitorPlay,
  PlayCircle,
  FileText,
  BookOpenCheck,
  Video,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  IMAGES,
  LOGIN_PANEL_DEMOS,
  LoginPanelRole,
  SCHOOL_SOFTWARE_FEATURES,
  SMART_CLASSROOM_CUSTOMERS,
  SMART_CLASSROOM_PRODUCTS,
  SMART_CLASSROOM_SERVICES,
  STUDIO_CATEGORIES,
  STUDIO_EQUIPMENT,
  TEACHING_APP_FEATURES,
} from '../data/classyariData';
import { ResilientImage } from './ResilientImage';
import { useInitialSkeleton } from '../hooks/useInitialSkeleton';
import {
  HardwareCardsSkeleton,
  SchoolSoftwarePreviewSkeleton,
  TeachingAppCardSkeleton,
  TeachingStudioCardSkeleton,
} from './SectionSkeletons';

export function SolutionsSection() {
  const isLoading = useInitialSkeleton(450);
  const [activeRole, setActiveRole] = useState<LoginPanelRole>('Admin');
  const [activeAppTab, setActiveAppTab] = useState<'classes' | 'materials' | 'progress'>('classes');

  const currentPanel =
    LOGIN_PANEL_DEMOS.find((panel) => panel.role === activeRole) ?? LOGIN_PANEL_DEMOS[0];

  return (
    <section id="solutions" className="bg-white border-b border-slate-200">
      {/* Solutions Introduction & Quick Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 lg:pt-24 pb-12 border-b border-slate-200">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#0F766E] mb-3">
              Our Complete Solutions
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#0B2421] tracking-tight text-balance">
              Four Integrated Pillars for Institutional &amp; Classroom Modernization
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            <a
              href="#school-software"
              className="px-3.5 py-2 text-xs sm:text-sm font-medium text-[#0B2421] bg-[#F4FBF8] hover:bg-[#ECFDF5] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              01. School Software
            </a>
            <a
              href="#teaching-app"
              className="px-3.5 py-2 text-xs sm:text-sm font-medium text-[#0B2421] bg-[#F4FBF8] hover:bg-[#ECFDF5] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              02. Teaching App
            </a>
            <a
              href="#hardware"
              className="px-3.5 py-2 text-xs sm:text-sm font-medium text-[#0B2421] bg-[#F4FBF8] hover:bg-[#ECFDF5] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              03. Smart Classroom
            </a>
            <a
              href="#teaching-studio"
              className="px-3.5 py-2 text-xs sm:text-sm font-medium text-[#0B2421] bg-[#F4FBF8] hover:bg-[#ECFDF5] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              04. Teaching Studio
            </a>
          </div>
        </div>
      </div>

      {/* CATEGORY A: SCHOOL MANAGEMENT SOFTWARE */}
      <div
        id="school-software"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 border-b border-slate-200"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Details, 21 features, 5 login panels */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-semibold tracking-wider uppercase text-[#0F766E] mb-2">
                01. School Management Software
              </p>
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#0B2421] tracking-tight text-balance mb-3">
                Manage Your School Smarter.
              </h3>
              <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                A unified institutional ERP designed to streamline admissions, fee collection,
                examinations, attendance, and parent-teacher communication across five dedicated
                user portals.
              </p>
            </div>

            <div>
              <h4 className="font-display font-semibold text-sm text-[#0B2421] mb-3">
                Five Dedicated Login Panels
              </h4>
              <div className="flex flex-wrap gap-2 text-xs font-medium text-slate-700">
                {LOGIN_PANEL_DEMOS.map((panel, index) => (
                  <span key={panel.role} className="inline-flex items-center gap-1.5">
                    <span className="font-mono text-[#0F766E]">0{index + 1}.</span>
                    <span>{panel.role}</span>
                    {index < LOGIN_PANEL_DEMOS.length - 1 && (
                      <span aria-hidden="true" className="text-slate-300 ml-1">
                        /
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-display font-semibold text-sm text-[#0B2421] mb-3">
                Complete Software Modules (21 Capabilities)
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-[13px] text-slate-700">
                {SCHOOL_SOFTWARE_FEATURES.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-2">
              <a
                href={buildWhatsAppUrl(
                  'Hello CLASSYARI, I would like to request a demo of the School Management Software.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px]"
              >
                Request Software Demo
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right: Interactive Software Dashboard Preview (Demo Data Clearly Labeled) */}
          <div className="lg:col-span-7">
            {isLoading ? (
              <SchoolSoftwarePreviewSkeleton />
            ) : (
            <div className="rounded-xl border border-slate-200 bg-[#F4FBF8] overflow-hidden">
              {/* Preview Top Bar */}
              <div className="bg-[#0B2421] text-white px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="font-display font-semibold text-sm tracking-tight">
                    CLASSYARI School ERP
                  </span>
                  <span aria-hidden="true" className="text-slate-500">
                    ·
                  </span>
                  <span className="text-xs text-slate-300">
                    Interactive Preview (Sample Demo Data)
                  </span>
                </div>
                <span className="text-xs font-mono text-[#6EE7B7]">Academic Session 2026–27</span>
              </div>

              {/* Interactive Login Panel Switcher */}
              <div className="bg-white border-b border-slate-200 px-4 sm:px-5 py-3 flex flex-wrap items-center gap-2">
                <span className="text-xs font-medium text-slate-500 mr-1">Switch Login Panel:</span>
                {LOGIN_PANEL_DEMOS.map((panel) => {
                  const isActive = panel.role === activeRole;
                  return (
                    <button
                      key={panel.role}
                      type="button"
                      onClick={() => setActiveRole(panel.role)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[34px] focus-visible:outline-2 focus-visible:outline-[#0F766E] ${
                        isActive
                          ? 'bg-[#0F766E] text-white'
                          : 'bg-[#F4FBF8] text-slate-700 hover:bg-[#ECFDF5]'
                      }`}
                    >
                      {panel.role} Panel
                    </button>
                  );
                })}
              </div>

              {/* Dashboard Canvas */}
              <div className="p-5 sm:p-6 space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-200">
                  <div>
                    <h4 className="font-display font-semibold text-base text-[#0B2421]">
                      {currentPanel.portalTitle}
                    </h4>
                    <p className="text-xs text-slate-600 mt-0.5">{currentPanel.summary}</p>
                  </div>
                  <span className="text-xs font-medium text-[#0F766E] whitespace-nowrap shrink-0">
                    Demo Preview · {currentPanel.role} View
                  </span>
                </div>

                {/* Metrics Grid with Tabular Numerals */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {currentPanel.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="bg-white border border-slate-200 rounded-lg p-3.5"
                    >
                      <p className="text-[11px] font-medium text-slate-500 truncate">
                        {metric.label}
                      </p>
                      <p className="font-mono font-semibold text-lg text-[#0B2421] tabular-nums mt-1">
                        {metric.value}
                      </p>
                      <p className="text-[11px] text-slate-500 mt-0.5 truncate">{metric.note}</p>
                    </div>
                  ))}
                </div>

                {/* Sample Data Table */}
                <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
                  <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#0B2421]">
                      Sample Records Table ({currentPanel.role})
                    </span>
                    <span className="text-[11px] text-slate-500">Demo Data Only</span>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="border-b border-slate-200 text-slate-500">
                          {currentPanel.tableHeaders.map((header) => (
                            <th key={header} className="py-2.5 px-4 font-semibold whitespace-nowrap">
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {currentPanel.rows.map((row) => (
                          <tr key={row.col1 + row.col2} className="hover:bg-slate-50/70">
                            <td className="py-2.5 px-4 font-mono tabular-nums text-slate-600 whitespace-nowrap">
                              {row.col1}
                            </td>
                            <td className="py-2.5 px-4 font-medium text-[#0B2421] whitespace-nowrap">
                              {row.col2}
                            </td>
                            <td className="py-2.5 px-4 text-slate-600 whitespace-nowrap">
                              {row.col3}
                            </td>
                            <td className="py-2.5 px-4 font-medium text-[#0F766E] whitespace-nowrap">
                              {row.status}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
            )}
          </div>
        </div>
      </div>

      {/* CATEGORY B: TEACHING APPLICATION */}
      <div
        id="teaching-app"
        className="bg-[#F4FBF8] border-b border-slate-200 py-16 lg:py-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left: Interactive Teaching App Interface Sample */}
            <div className="lg:col-span-6 order-2 lg:order-1">
              {isLoading ? (
                <TeachingAppCardSkeleton />
              ) : (
              <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                <div className="bg-[#0B2421] text-white px-5 py-3.5 flex items-center justify-between">
                  <span className="font-display font-semibold text-sm">
                    Teaching &amp; Learning Platform
                  </span>
                  <span className="text-xs text-slate-300">Sample Application View</span>
                </div>

                {/* App Module Tabs */}
                <div className="border-b border-slate-200 px-4 py-2.5 flex flex-wrap gap-2 bg-slate-50">
                  <button
                    type="button"
                    onClick={() => setActiveAppTab('classes')}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      activeAppTab === 'classes'
                        ? 'bg-[#0F766E] text-white'
                        : 'text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    Live &amp; Recorded Classes
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveAppTab('materials')}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      activeAppTab === 'materials'
                        ? 'bg-[#0F766E] text-white'
                        : 'text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    PDF Notes &amp; Assignments
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveAppTab('progress')}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      activeAppTab === 'progress'
                        ? 'bg-[#0F766E] text-white'
                        : 'text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    Exams &amp; Progress
                  </button>
                </div>

                <div className="p-5 sm:p-6">
                  {activeAppTab === 'classes' && (
                    <div className="space-y-4">
                      <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200">
                        <div>
                          <p className="text-xs font-medium text-[#0F766E]">
                            Sample Course · Physics Batch
                          </p>
                          <h4 className="font-display font-semibold text-base text-[#0B2421] mt-1">
                            Electrostatics &amp; Capacitance — Lecture 04
                          </h4>
                          <p className="text-xs text-slate-600 mt-1">
                            Live Interactive Session · Recorded Replay Available
                          </p>
                        </div>
                        <MonitorPlay className="w-6 h-6 text-[#0F766E] shrink-0" />
                      </div>
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between p-3 bg-[#F4FBF8] rounded-lg border border-slate-200">
                          <div className="flex items-center gap-3">
                            <PlayCircle className="w-4 h-4 text-[#0F766E] shrink-0" />
                            <div>
                              <p className="text-xs font-semibold text-[#0B2421]">
                                Lecture 03: Gauss Law Applications
                              </p>
                              <p className="text-[11px] text-slate-500">
                                Recorded HD Video · 48 mins
                              </p>
                            </div>
                          </div>
                          <span className="text-[11px] font-mono text-slate-600">HD 1080p</span>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-[#F4FBF8] rounded-lg border border-slate-200">
                          <div className="flex items-center gap-3">
                            <PlayCircle className="w-4 h-4 text-[#0F766E] shrink-0" />
                            <div>
                              <p className="text-xs font-semibold text-[#0B2421]">
                                Lecture 02: Electric Flux &amp; Field Lines
                              </p>
                              <p className="text-[11px] text-slate-500">
                                Recorded HD Video · 52 mins
                              </p>
                            </div>
                          </div>
                          <span className="text-[11px] font-mono text-slate-600">HD 1080p</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeAppTab === 'materials' && (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                        <h4 className="font-display font-semibold text-sm text-[#0B2421]">
                          Digital Study Materials &amp; Homework (Demo View)
                        </h4>
                        <span className="text-[11px] text-slate-500">Teacher &amp; Student Sync</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-[#F4FBF8] rounded-lg border border-slate-200">
                        <div className="flex items-center gap-3">
                          <FileText className="w-4 h-4 text-[#0F766E] shrink-0" />
                          <div>
                            <p className="text-xs font-semibold text-[#0B2421]">
                              Chapter 4 Formula Sheet &amp; Solved Examples
                            </p>
                            <p className="text-[11px] text-slate-500">PDF Study Notes · 2.4 MB</p>
                          </div>
                        </div>
                        <span className="text-xs font-medium text-[#0F766E]">PDF</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-[#F4FBF8] rounded-lg border border-slate-200">
                        <div className="flex items-center gap-3">
                          <BookOpenCheck className="w-4 h-4 text-[#0F766E] shrink-0" />
                          <div>
                            <p className="text-xs font-semibold text-[#0B2421]">
                              Weekly Practice Sheet — Set 05
                            </p>
                            <p className="text-[11px] text-slate-500">
                              Homework Assignment · Due Friday
                            </p>
                          </div>
                        </div>
                        <span className="text-xs font-medium text-slate-700">Assigned</span>
                      </div>
                    </div>
                  )}

                  {activeAppTab === 'progress' && (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                        <h4 className="font-display font-semibold text-sm text-[#0B2421]">
                          Online Examination &amp; Progress Tracking (Demo Data)
                        </h4>
                        <span className="text-[11px] font-mono text-[#0F766E]">Sample Report</span>
                      </div>
                      <div className="grid grid-cols-3 gap-3">
                        <div className="p-3 bg-[#F4FBF8] rounded-lg border border-slate-200">
                          <p className="text-[11px] text-slate-500">Lectures Watched</p>
                          <p className="font-mono font-semibold text-base text-[#0B2421] tabular-nums mt-1">
                            18 / 20
                          </p>
                        </div>
                        <div className="p-3 bg-[#F4FBF8] rounded-lg border border-slate-200">
                          <p className="text-[11px] text-slate-500">Online Tests</p>
                          <p className="font-mono font-semibold text-base text-[#0B2421] tabular-nums mt-1">
                            6 Done
                          </p>
                        </div>
                        <div className="p-3 bg-[#F4FBF8] rounded-lg border border-slate-200">
                          <p className="text-[11px] text-slate-500">Avg. Score</p>
                          <p className="font-mono font-semibold text-base text-[#0F766E] tabular-nums mt-1">
                            86.0%
                          </p>
                        </div>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        Dedicated Teacher Dashboard and Student Dashboard keep course content,
                        assessments, and completion tracking organized in one digital workspace.
                      </p>
                    </div>
                  )}
                </div>
              </div>
              )}
            </div>

            {/* Right: Features & CTA */}
            <div className="lg:col-span-6 order-1 lg:order-2 space-y-6">
              <div>
                <p className="text-xs font-semibold tracking-wider uppercase text-[#0F766E] mb-2">
                  02. Teaching Application
                </p>
                <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#0B2421] tracking-tight text-balance mb-3">
                  Digital Learning Made Easier.
                </h3>
                <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                  Built for schools, coaching institutes, and educators delivering live instruction,
                  recorded video courses, study notes, and online assessments from a single learning
                  platform.
                </p>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-slate-700">
                {TEACHING_APP_FEATURES.map((feature) => (
                  <li key={feature} className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-[#0F766E] shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2">
                <a
                  href={buildWhatsAppUrl(
                    'Hello CLASSYARI, I would like to explore the Teaching Application for our institution.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px]"
                >
                  Explore Teaching Application
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CATEGORY C: SMART CLASSROOM & HARDWARE SOLUTIONS */}
      <div
        id="hardware"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 border-b border-slate-200"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-xs font-semibold tracking-wider uppercase text-[#0F766E] mb-2">
                03. Smart Classroom &amp; Hardware Solutions
              </p>
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#0B2421] tracking-tight text-balance mb-3">
                Upgrade Your Classroom with Smart Technology.
              </h3>
              <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                Complete classroom hardware supply, structural installation, software integration,
                and faculty training tailored for{' '}
                {SMART_CLASSROOM_CUSTOMERS.join(', ').replace(/, ([^,]*)$/, ', and $1')}.
              </p>
            </div>

            {isLoading ? (
              <HardwareCardsSkeleton />
            ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              <div className="bg-[#F4FBF8] border border-slate-200 rounded-xl p-5">
                <h4 className="font-display font-semibold text-sm text-[#0B2421] mb-3">
                  Hardware &amp; Display Products
                </h4>
                <ul className="space-y-2 text-[13px] text-slate-700">
                  {SMART_CLASSROOM_PRODUCTS.map((product) => (
                    <li key={product} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" />
                      <span>{product}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-[#F4FBF8] border border-slate-200 rounded-xl p-5">
                <h4 className="font-display font-semibold text-sm text-[#0B2421] mb-3">
                  Installation &amp; Support Services
                </h4>
                <ul className="space-y-2 text-[13px] text-slate-700">
                  {SMART_CLASSROOM_SERVICES.map((service) => (
                    <li key={service} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" />
                      <span>{service}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-slate-200">
              <div className="text-xs text-slate-600">
                <span className="font-semibold text-[#0B2421]">Designed For: </span>
                {SMART_CLASSROOM_CUSTOMERS.join(' · ')}
              </div>
              <a
                href={buildWhatsAppUrl(
                  'Hello CLASSYARI, I would like to request a Smart Board & Smart Classroom quotation.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px]"
              >
                Get Smart Board Quotation
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <div className="rounded-xl overflow-hidden border border-slate-200 bg-[#0B2421]">
              <ResilientImage
                src={IMAGES.smartBoardPanel}
                alt="Wall-mounted 4K interactive smart board and digital podium in a lecture hall"
                fallbackTitle="4K Interactive Smart Classroom"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-lg border border-slate-200 p-4 bg-white">
                <p className="font-display font-semibold text-sm text-[#0B2421]">
                  Leading Display Brands
                </p>
                <p className="text-xs text-slate-600 mt-1">
                  MAXHUB, BenQ, and Samsung interactive flat panels configured for classroom clarity.
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 p-4 bg-white">
                <p className="font-display font-semibold text-sm text-[#0B2421]">
                  Turnkey Commissioning
                </p>
                <p className="text-xs text-slate-600 mt-1">
                  Wall mount or mobile floor stand assembly, software setup, and teacher onboarding.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CATEGORY D: PROFESSIONAL TEACHING STUDIO SETUP */}
      <div id="teaching-studio" className="bg-[#0B2421] text-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="rounded-xl overflow-hidden border border-teal-900/60 bg-[#071715]">
                <ResilientImage
                  src={IMAGES.teachingStudio}
                  alt="Professional educational video recording and live streaming studio setup with camera, studio lighting, and interactive display"
                  fallbackTitle="Professional Teaching Studio Setup"
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              {isLoading ? (
                <TeachingStudioCardSkeleton />
              ) : (
              <>
              <div>
                <p className="text-xs font-semibold tracking-wider uppercase text-[#6EE7B7] mb-2">
                  04. Professional Teaching Studio Setup
                </p>
                <h3 className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight text-balance mb-3">
                  Create Your Own Professional Teaching Studio.
                </h3>
                <p className="text-sm sm:text-[15px] text-slate-300 leading-relaxed">
                  Complete studio design and installation for educators, coaching institutes, and
                  universities producing crisp recorded lectures and uninterrupted live classes.
                </p>
              </div>

              {/* Studio Categories */}
              <div>
                <h4 className="font-display font-semibold text-sm text-white mb-2.5">
                  Studio Categories
                </h4>
                <div className="flex flex-wrap gap-2">
                  {STUDIO_CATEGORIES.map((category) => (
                    <span
                      key={category}
                      className="inline-flex items-center gap-1.5 text-xs text-slate-200 bg-[#133632] border border-teal-900/60 px-3 py-1.5 rounded-md"
                    >
                      <Video className="w-3.5 h-3.5 text-[#6EE7B7] shrink-0" />
                      {category}
                    </span>
                  ))}
                </div>
              </div>

              {/* Equipment & Services */}
              <div>
                <h4 className="font-display font-semibold text-sm text-white mb-3">
                  Equipment &amp; Turnkey Services
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-slate-200">
                  {STUDIO_EQUIPMENT.map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-[#6EE7B7] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2">
                <a
                  href={buildWhatsAppUrl(
                    'Hello CLASSYARI, I want to enquire about building a Professional Teaching Studio Setup.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px]"
                >
                  Build Your Teaching Studio
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
              </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
