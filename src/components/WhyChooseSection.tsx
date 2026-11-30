import { WHY_CHOOSE_ITEMS } from '../data/classyariData';

export function WhyChooseSection() {
  return (
    <section id="why-choose" className="bg-[#F4FBF8] border-b border-slate-200 py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold tracking-wider uppercase text-[#0F766E] mb-3">
            Why Choose CLASSYARI
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#0B2421] tracking-tight text-balance mb-4">
            Practical Technology Built Around Real Institutional Workflows
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Every software deployment, interactive panel, and recording studio is structured for
            long-term dependability, straightforward administration, and responsive support.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_CHOOSE_ITEMS.map((item) => (
            <div
              key={item.number}
              className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between"
            >
              <div>
                <p className="font-mono text-xs font-semibold text-[#0F766E] tabular-nums mb-3">
                  {item.number}
                </p>
                <h3 className="font-display font-semibold text-base text-[#0B2421] leading-snug mb-2.5">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
