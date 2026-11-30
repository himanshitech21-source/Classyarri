import { useState } from 'react';
import { ArrowUpRight, Calculator, Check } from 'lucide-react';
import { buildWhatsAppUrl, PRICING_PLANS, PricingPlan } from '../data/classyariData';
import { useInitialSkeleton } from '../hooks/useInitialSkeleton';
import { PricingSkeletonGrid } from './SectionSkeletons';

interface PricingSectionProps {
  onSelectPlanForForm?: (planLabel: string) => void;
}

const PRESET_STUDENTS = [150, 300, 500, 1000];

export function PricingSection({ onSelectPlanForForm }: PricingSectionProps) {
  const isLoading = useInitialSkeleton(450);
  const [studentCount, setStudentCount] = useState<number>(300);

  const safeStudents = Number.isFinite(studentCount) && studentCount > 0 ? studentCount : 0;
  const basicMonthlyTotal = safeStudents * 8;
  const completeMonthlyTotal = safeStudents * 10;

  const formatINR = (amount: number) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);

  const buildPlanWhatsAppLink = (plan: PricingPlan) => {
    const message = `Hello CLASSYARI, I am interested in ${plan.name} (${plan.categoryLabel}) at ${plan.price} ${plan.period} (${plan.setupNote}). Please share further details.`;
    return buildWhatsAppUrl(message);
  };

  return (
    <section id="pricing" className="bg-[#F4FBF8] border-b border-slate-200 py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#0F766E] mb-3">
              Software, App &amp; Website Pricing
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#0B2421] tracking-tight text-balance mb-4">
              Simple, Transparent Plans for Every School &amp; Institute
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Pay strictly per student for School Management Software, or choose our dedicated
              School Application and Website packages with clear one-time setup pricing.
            </p>
          </div>
        </div>

        {isLoading ? (
          <PricingSkeletonGrid />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch">
            {PRICING_PLANS.map((plan) => {
              const isFeatured = Boolean(plan.featured);
              return (
                <div
                  key={plan.id}
                  className={`flex flex-col justify-between rounded-xl p-6 border transition-all duration-150 ${
                    isFeatured
                      ? 'bg-[#0B2421] text-white border-[#0B2421] shadow-md'
                      : 'bg-white text-[#0B2421] border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span
                        className={`text-xs font-semibold uppercase tracking-wider ${
                          isFeatured ? 'text-[#6EE7B7]' : 'text-[#0F766E]'
                        }`}
                      >
                        {plan.categoryLabel}
                      </span>
                    </div>

                    <h3
                      className={`font-display font-bold text-xl tracking-tight mb-2.5 ${
                        isFeatured ? 'text-white' : 'text-[#0B2421]'
                      }`}
                    >
                      {plan.name}
                    </h3>

                    <p
                      className={`text-xs sm:text-[13px] leading-relaxed mb-5 min-h-[40px] ${
                        isFeatured ? 'text-slate-300' : 'text-slate-600'
                      }`}
                    >
                      {plan.suitability}
                    </p>

                    <div
                      className={`pb-5 mb-5 border-b ${
                        isFeatured ? 'border-teal-900/60' : 'border-slate-200'
                      }`}
                    >
                      <div className="flex items-baseline gap-1.5 flex-wrap">
                        <span
                          className={`font-display font-bold text-3xl sm:text-4xl tracking-tight tabular-nums ${
                            isFeatured ? 'text-white' : 'text-[#0B2421]'
                          }`}
                        >
                          {plan.price}
                        </span>
                        <span
                          className={`text-xs font-medium ${
                            isFeatured ? 'text-slate-300' : 'text-slate-600'
                          }`}
                        >
                          / {plan.period}
                        </span>
                      </div>
                      <p
                        className={`text-xs font-semibold mt-2.5 ${
                          isFeatured ? 'text-[#6EE7B7]' : 'text-[#0F766E]'
                        }`}
                      >
                        {plan.setupNote}
                      </p>
                    </div>

                    <ul className="space-y-2.5 mb-7">
                      {plan.highlights.map((item) => (
                        <li
                          key={item}
                          className={`flex items-start gap-2.5 text-[13px] leading-snug ${
                            isFeatured ? 'text-slate-200' : 'text-slate-700'
                          }`}
                        >
                          <Check
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              isFeatured ? 'text-[#6EE7B7]' : 'text-[#0F766E]'
                            }`}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2">
                    <a
                      href={buildPlanWhatsAppLink(plan)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap min-h-[44px] ${
                        isFeatured
                          ? 'bg-[#0F766E] hover:bg-[#115E59] text-white'
                          : 'bg-[#0B2421] hover:bg-[#133632] text-white'
                      }`}
                    >
                      Enquire Now
                      <ArrowUpRight className="w-4 h-4" />
                    </a>

                    {onSelectPlanForForm && (
                      <a
                        href="#contact"
                        onClick={() => {
                          const serviceMap: Record<string, string> = {
                            'erp-basic':
                              'School Management Software — Basic Plan (₹5,000 Setup + ₹8/student/month)',
                            'erp-complete':
                              'School Management Software + LMS & Parent Login (₹5,000 Setup + ₹10/student/month)',
                            'school-app': 'School Application (₹2,000/month)',
                            'school-website': 'School Website (₹7,000 One-Time)',
                          };
                          onSelectPlanForForm(serviceMap[plan.id] ?? plan.name);
                        }}
                        className={`w-full inline-flex items-center justify-center px-3 py-2 text-xs font-medium rounded-lg transition-colors ${
                          isFeatured
                            ? 'text-slate-300 hover:text-white'
                            : 'text-slate-600 hover:text-[#0F766E]'
                        }`}
                      >
                        Or fill enquiry form
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Interactive Monthly Software Cost Estimator */}
        <div className="mt-10 bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
                <Calculator className="w-4 h-4 text-[#0F766E]" />
                <span>Per-Student Software Cost Estimator</span>
              </div>
              <h3 className="font-display font-bold text-xl text-[#0B2421]">
                Estimate Your School&apos;s Monthly Software Cost
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Enter your active student strength to compare the{' '}
                <strong className="text-[#0B2421]">Basic Plan (₹8/student)</strong> and the{' '}
                <strong className="text-[#0B2421]">
                  Complete ERP + LMS + Parent Login Plan (₹10/student)
                </strong>
                .
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <label htmlFor="student-estimator-input" className="text-xs font-semibold text-[#0B2421]">
                  Students:
                </label>
                <input
                  id="student-estimator-input"
                  type="number"
                  min={1}
                  max={25000}
                  value={studentCount || ''}
                  onChange={(e) => setStudentCount(Math.max(0, Number(e.target.value)))}
                  className="w-28 px-3 py-2 text-sm font-mono font-semibold tabular-nums text-[#0B2421] bg-[#F4FBF8] border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
                />
                <div className="flex flex-wrap gap-1.5">
                  {PRESET_STUDENTS.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setStudentCount(preset)}
                      className={`px-2.5 py-1.5 text-xs font-mono font-medium rounded-md transition-colors tabular-nums ${
                        studentCount === preset
                          ? 'bg-[#0B2421] text-white'
                          : 'bg-[#F4FBF8] text-slate-700 hover:bg-[#ECFDF5]'
                      }`}
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-[#F4FBF8] border border-slate-200 rounded-xl p-5 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-semibold text-[#0F766E]">Basic School ERP (₹8/student)</p>
                  <p className="font-display font-bold text-2xl sm:text-3xl text-[#0B2421] tabular-nums mt-2">
                    {formatINR(basicMonthlyTotal)}
                    <span className="text-xs font-sans font-medium text-slate-600"> / month</span>
                  </p>
                  <p className="text-xs font-medium text-[#0F766E] mt-1.5">
                    + ₹5,000 One-Time Setup Fee
                  </p>
                </div>
                <a
                  href={buildWhatsAppUrl(
                    `Hello CLASSYARI, I calculated an estimate for Basic School ERP (₹8/student/month + ₹5,000 setup) for ${safeStudents} students (${formatINR(basicMonthlyTotal)}/month). Please share demo details.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B2421] hover:text-[#0F766E]"
                >
                  Enquire Basic Plan for {safeStudents} students
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="bg-[#0B2421] text-white border border-[#0B2421] rounded-xl p-5 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-semibold text-[#6EE7B7]">
                    ERP + LMS + Parent Login (₹10/student)
                  </p>
                  <p className="font-display font-bold text-2xl sm:text-3xl text-white tabular-nums mt-2">
                    {formatINR(completeMonthlyTotal)}
                    <span className="text-xs font-sans font-medium text-slate-300"> / month</span>
                  </p>
                  <p className="text-xs font-medium text-[#6EE7B7] mt-1.5">
                    + ₹5,000 One-Time Setup Fee
                  </p>
                </div>
                <a
                  href={buildWhatsAppUrl(
                    `Hello CLASSYARI, I calculated an estimate for School ERP + LMS Online Class + Parent Login (₹10/student/month + ₹5,000 setup) for ${safeStudents} students (${formatINR(completeMonthlyTotal)}/month). Please share demo details.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#6EE7B7] hover:text-white"
                >
                  Enquire Complete Plan for {safeStudents} students
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <p className="mt-8 text-xs sm:text-sm text-slate-600 text-center">
          Final pricing and setup charges may vary depending on school requirements.
        </p>
      </div>
    </section>
  );
}
