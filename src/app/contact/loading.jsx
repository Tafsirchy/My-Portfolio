export default function ContactLoading() {
  return (
    <div
      className="min-h-screen bg-[#FAF9F6] dark:bg-[#0F1117] transition-colors duration-200"
      aria-busy="true"
      aria-label="Loading contact page"
    >
      <main className="max-w-4xl mx-auto px-4 sm:px-8 lg:px-12 py-8 sm:py-20 space-y-8 sm:space-y-10">
        {/* Breadcrumb */}
        <div className="flex items-center justify-between gap-4">
          <div className="skeleton h-5 w-32 rounded-md" />
          <div className="skeleton h-9 w-9 rounded-xl" />
        </div>

        {/* Heading */}
        <div className="space-y-3">
          <div className="skeleton h-9 w-52 rounded-lg" />
          <div className="skeleton h-5 w-full max-w-[520px] rounded-md" />
        </div>

        {/* Direct Channels */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="skeleton h-32 rounded-2xl" />
          <div className="skeleton h-32 rounded-2xl" />
        </div>

        {/* Form Surface */}
        <div className="rounded-2xl border border-[rgba(24,26,32,0.09)] dark:border-white/10 bg-[#F1EFEA]/70 dark:bg-[#171A23] p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="skeleton h-11 rounded-xl" />
            <div className="skeleton h-11 rounded-xl" />
          </div>
          <div className="skeleton h-11 rounded-xl" />
          <div className="skeleton h-32 rounded-xl" />
          <div className="skeleton h-11 w-40 rounded-xl" />
        </div>
      </main>
    </div>
  );
}
