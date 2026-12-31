export default function TechnicalSpecLoading() {
  return (
    <div
      className="min-h-screen bg-[#FAF9F6] dark:bg-[#0F1117] transition-colors duration-200"
      aria-busy="true"
      aria-label="Loading technical specification"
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
          <div className="skeleton h-11 w-2/3 rounded-lg" />
          <div className="skeleton h-6 w-52 rounded-md" />
        </div>

        {/* Tab Bar */}
        <div className="skeleton h-12 w-64 rounded-xl" />

        {/* Transparency Notice */}
        <div className="skeleton h-20 w-full rounded-xl" />

        {/* Repo Tree */}
        <div className="space-y-3 pt-4">
          <div className="skeleton h-6 w-56 rounded-md" />
          <div className="skeleton h-52 w-full rounded-2xl" />
        </div>

        {/* RBAC Table Placeholder */}
        <div className="space-y-3 pt-4">
          <div className="skeleton h-6 w-52 rounded-md" />
          <div className="skeleton h-40 w-full rounded-2xl" />
        </div>
      </main>
    </div>
  );
}
