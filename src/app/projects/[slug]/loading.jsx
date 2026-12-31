export default function CaseStudyLoading() {
  return (
    <div
      className="min-h-screen bg-[#FAF9F6] dark:bg-[#0F1117] transition-colors duration-200"
      aria-busy="true"
      aria-label="Loading case study"
    >
      <main className="max-w-4xl mx-auto px-4 sm:px-8 lg:px-12 py-8 sm:py-16 space-y-10">
        {/* Breadcrumb */}
        <div className="flex items-center justify-between">
          <div className="skeleton h-5 w-36 rounded-md" />
          <div className="flex items-center gap-2">
            <div className="skeleton h-4 w-12 rounded-md" />
            <div className="skeleton h-8 w-8 rounded-lg" />
          </div>
        </div>

        {/* Header */}
        <div className="space-y-4">
          <div className="flex gap-2">
            <div className="skeleton h-6 w-40 rounded-md" />
            <div className="skeleton h-6 w-32 rounded-md" />
          </div>
          <div className="skeleton h-11 w-3/4 max-w-[520px] rounded-lg" />
          <div className="space-y-2 max-w-[65ch]">
            <div className="skeleton h-4 w-full rounded-md" />
            <div className="skeleton h-4 w-5/6 rounded-md" />
          </div>
          <div className="flex flex-wrap gap-3 pt-1">
            <div className="skeleton h-11 w-40 rounded-xl" />
            <div className="skeleton h-11 w-36 rounded-xl" />
          </div>
        </div>

        {/* 4-Col Executive Spec Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 py-4 px-5 rounded-xl border border-[rgba(24,26,32,0.08)] dark:border-white/10 bg-[#F1EFEA]/65 dark:bg-[#171A23]">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="space-y-1.5">
              <div className="skeleton h-3 w-16 rounded" />
              <div className="skeleton h-4 w-28 rounded" />
            </div>
          ))}
        </div>

        {/* Tab Bar */}
        <div className="skeleton h-12 w-64 rounded-xl" />

        {/* Hero Preview */}
        <div className="skeleton aspect-[16/10] w-full rounded-2xl border border-[rgba(24,26,32,0.08)] dark:border-white/10" />

        {/* Highlights Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-6 border-y border-[rgba(24,26,32,0.09)] dark:border-white/10">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="space-y-2">
              <div className="skeleton h-6 w-24 rounded-md" />
              <div className="skeleton h-3.5 w-32 rounded" />
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
