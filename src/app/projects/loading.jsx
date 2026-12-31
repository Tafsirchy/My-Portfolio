export default function ProjectsLoading() {
  return (
    <div
      className="min-h-screen bg-[#FAF9F6] dark:bg-[#0F1117] transition-colors duration-200"
      aria-busy="true"
      aria-label="Loading projects"
    >
      <main className="max-w-4xl mx-auto px-4 sm:px-8 lg:px-12 py-8 sm:py-20 space-y-8 sm:space-y-10">
        {/* Breadcrumb row */}
        <div className="flex items-center justify-between gap-4">
          <div className="skeleton h-5 w-32 rounded-md" />
          <div className="skeleton h-9 w-9 rounded-xl" />
        </div>

        {/* Heading */}
        <div className="space-y-3">
          <div className="skeleton h-9 w-72 max-w-full rounded-lg" />
          <div className="skeleton h-5 w-full max-w-[540px] rounded-md" />
        </div>

        {/* Filter Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[rgba(24,26,32,0.08)] dark:border-white/10">
          <div className="flex flex-wrap gap-2">
            <div className="skeleton h-10 w-28 rounded-lg" />
            <div className="skeleton h-10 w-36 rounded-lg" />
            <div className="skeleton h-10 w-44 rounded-lg" />
            <div className="skeleton h-10 w-32 rounded-lg" />
          </div>
          <div className="skeleton h-4 w-24 rounded-md" />
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className="rounded-2xl bg-[#F1EFEA]/80 dark:bg-[#171A23] border border-[rgba(24,26,32,0.09)] dark:border-white/10 p-5 space-y-4"
            >
              <div className="skeleton aspect-[16/10] w-full rounded-xl" />
              <div className="space-y-2">
                <div className="skeleton h-6 w-2/3 rounded-md" />
                <div className="skeleton h-4 w-full rounded-md" />
                <div className="skeleton h-4 w-4/5 rounded-md" />
              </div>
              <div className="flex flex-wrap gap-1.5">
                <div className="skeleton h-5 w-16 rounded-md" />
                <div className="skeleton h-5 w-20 rounded-md" />
                <div className="skeleton h-5 w-14 rounded-md" />
              </div>
              <div className="flex items-center justify-between pt-3.5 border-t border-[rgba(24,26,32,0.08)] dark:border-white/10">
                <div className="skeleton h-10 w-28 rounded-lg" />
                <div className="skeleton h-10 w-10 rounded-lg" />
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
