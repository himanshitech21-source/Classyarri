interface SkeletonBlockProps {
  className?: string;
  dark?: boolean;
}

function SkeletonBlock({ className = '', dark = false }: SkeletonBlockProps) {
  return (
    <div
      aria-hidden="true"
      className={`relative overflow-hidden rounded-md ${
        dark ? 'bg-[#133632]' : 'bg-slate-200/80'
      } ${className}`}
    >
      <div
        className={`skeleton-shimmer absolute inset-0 ${
          dark
            ? 'bg-gradient-to-r from-transparent via-white/10 to-transparent'
            : 'bg-gradient-to-r from-transparent via-white/70 to-transparent'
        }`}
      />
    </div>
  );
}

export function PricingSkeletonGrid() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading pricing plans"
      className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch"
    >
      {[0, 1, 2, 3].map((index) => {
        const isDark = index === 1;
        return (
          <div
            key={index}
            className={`flex flex-col justify-between rounded-xl p-6 border ${
              isDark
                ? 'bg-[#0B2421] border-[#0B2421]'
                : 'bg-white border-slate-200'
            }`}
          >
            <div>
              <SkeletonBlock dark={isDark} className="h-3.5 w-24 mb-2.5" />
              <SkeletonBlock dark={isDark} className="h-6 w-44 mb-3" />
              <SkeletonBlock dark={isDark} className="h-4 w-full mb-2" />
              <SkeletonBlock dark={isDark} className="h-4 w-4/5 mb-6" />

              <div
                className={`pb-5 mb-5 border-b ${
                  isDark ? 'border-slate-700' : 'border-slate-200'
                }`}
              >
                <div className="flex items-baseline gap-2">
                  <SkeletonBlock dark={isDark} className="h-9 w-24" />
                  <SkeletonBlock dark={isDark} className="h-3.5 w-28" />
                </div>
                <SkeletonBlock dark={isDark} className="h-3.5 w-40 mt-3" />
              </div>

              <div className="space-y-3 mb-8">
                <SkeletonBlock dark={isDark} className="h-3.5 w-full" />
                <SkeletonBlock dark={isDark} className="h-3.5 w-11/12" />
                <SkeletonBlock dark={isDark} className="h-3.5 w-10/12" />
                <SkeletonBlock dark={isDark} className="h-3.5 w-9/12" />
                <SkeletonBlock dark={isDark} className="h-3.5 w-10/12" />
              </div>
            </div>

            <div className="space-y-2.5">
              <SkeletonBlock dark={isDark} className="h-11 w-full rounded-lg" />
              <SkeletonBlock dark={isDark} className="h-5 w-40 mx-auto" />
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function SchoolSoftwarePreviewSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading school software preview"
      className="rounded-xl border border-slate-200 bg-[#F4FBF8] overflow-hidden"
    >
      <div className="bg-[#0B2421] px-5 py-3.5 flex items-center justify-between gap-3">
        <SkeletonBlock dark className="h-4 w-56" />
        <SkeletonBlock dark className="h-3.5 w-32" />
      </div>

      <div className="bg-white border-b border-slate-200 px-4 sm:px-5 py-3 flex flex-wrap gap-2">
        {[0, 1, 2, 3, 4].map((item) => (
          <SkeletonBlock key={item} className="h-8 w-24" />
        ))}
      </div>

      <div className="p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-200">
          <div className="space-y-2">
            <SkeletonBlock className="h-5 w-60" />
            <SkeletonBlock className="h-3.5 w-80 max-w-full" />
          </div>
          <SkeletonBlock className="h-4 w-32" />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[0, 1, 2, 3].map((metric) => (
            <div key={metric} className="bg-white border border-slate-200 rounded-lg p-3.5 space-y-2">
              <SkeletonBlock className="h-3 w-20" />
              <SkeletonBlock className="h-6 w-16" />
              <SkeletonBlock className="h-3 w-24" />
            </div>
          ))}
        </div>

        <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
          <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex justify-between">
            <SkeletonBlock className="h-4 w-40" />
            <SkeletonBlock className="h-3.5 w-20" />
          </div>
          <div className="p-4 space-y-3">
            {[0, 1, 2, 3].map((row) => (
              <div key={row} className="grid grid-cols-4 gap-4">
                <SkeletonBlock className="h-4 w-full" />
                <SkeletonBlock className="h-4 w-full" />
                <SkeletonBlock className="h-4 w-full" />
                <SkeletonBlock className="h-4 w-16" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function TeachingAppCardSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading teaching application preview"
      className="bg-white border border-slate-200 rounded-xl overflow-hidden"
    >
      <div className="bg-[#0B2421] px-5 py-3.5 flex items-center justify-between">
        <SkeletonBlock dark className="h-4 w-48" />
        <SkeletonBlock dark className="h-3.5 w-28" />
      </div>
      <div className="border-b border-slate-200 px-4 py-2.5 flex gap-2 bg-slate-50">
        <SkeletonBlock className="h-8 w-36" />
        <SkeletonBlock className="h-8 w-36" />
        <SkeletonBlock className="h-8 w-28" />
      </div>
      <div className="p-5 sm:p-6 space-y-4">
        <div className="pb-4 border-b border-slate-200 space-y-2">
          <SkeletonBlock className="h-3.5 w-36" />
          <SkeletonBlock className="h-5 w-72 max-w-full" />
          <SkeletonBlock className="h-3.5 w-52" />
        </div>
        <div className="space-y-2.5">
          <SkeletonBlock className="h-14 w-full rounded-lg" />
          <SkeletonBlock className="h-14 w-full rounded-lg" />
        </div>
      </div>
    </div>
  );
}

export function HardwareCardsSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading smart classroom hardware cards"
      className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2"
    >
      {[0, 1].map((card) => (
        <div key={card} className="bg-[#F4FBF8] border border-slate-200 rounded-xl p-5 space-y-3">
          <SkeletonBlock className="h-4 w-44 mb-4" />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((line) => (
            <SkeletonBlock key={line} className="h-3.5 w-5/6" />
          ))}
        </div>
      ))}
    </div>
  );
}

export function TeachingStudioCardSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading teaching studio specifications"
      className="space-y-6"
    >
      <div className="space-y-3">
        <SkeletonBlock dark className="h-3.5 w-48" />
        <SkeletonBlock dark className="h-8 w-80 max-w-full" />
        <SkeletonBlock dark className="h-4 w-full" />
        <SkeletonBlock dark className="h-4 w-5/6" />
      </div>
      <div className="flex flex-wrap gap-2">
        {[0, 1, 2, 3, 4].map((pill) => (
          <SkeletonBlock key={pill} dark className="h-8 w-36" />
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {[0, 1, 2, 3, 4, 5, 6, 7].map((eq) => (
          <SkeletonBlock key={eq} dark className="h-4 w-44" />
        ))}
      </div>
      <SkeletonBlock dark className="h-11 w-52 rounded-lg" />
    </div>
  );
}
