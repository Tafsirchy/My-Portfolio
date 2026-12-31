import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ArrowUpRight, BookOpen, FileCode2, Info } from 'lucide-react';
import Dock from '@/components/Dock';

export default function ProjectPageShell({
  project,
  currentIndex,
  prevProject,
  nextProject,
  activeTab,
  children,
}) {
  const cs = project.caseStudy || {};
  const architectureType = project.architecture || 'Unified Full-Stack Application';
  const caseStudyHref = `/projects/${project.slug}`;
  const specHref = `/projects/${project.slug}/spec`;
  const isSpec = activeTab === 'spec';

  return (
    <div className="min-h-screen bg-[#FAF9F6] dark:bg-[#0F1117] text-[#181A20] dark:text-[#F3F4F6] font-sans transition-colors duration-200">
      <main
        id="main-content"
        className="max-w-4xl mx-auto px-4 sm:px-8 lg:px-12 py-8 sm:py-16 space-y-10"
      >
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="flex items-center justify-between text-sm font-semibold">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 min-h-[40px] text-[#0F766E] dark:text-[#2DD4BF] hover:text-[#115E59] dark:hover:text-[#5EEAD4] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Projects</span>
          </Link>
          <Link
            href="/"
            aria-label="Tafsir Chowdhury — Home"
            className="inline-flex items-center gap-2 min-h-[40px] text-[#5A606E] dark:text-[#A1A8B5] hover:text-[#181A20] dark:hover:text-white transition-colors cursor-pointer"
          >
            <span>Home</span>
            <span className="relative w-8 h-8 rounded-lg overflow-hidden border border-[rgba(24,26,32,0.12)] dark:border-white/15 bg-[#08172B] shrink-0">
              <Image
                src="/assets/Me.Logo.jpeg"
                alt="Tafsir Chowdhury Logo"
                fill
                sizes="32px"
                className="object-cover"
              />
            </span>
          </Link>
        </nav>

        {/* Executive Header */}
        <header className="space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-1 bg-[#0F766E]/10 dark:bg-[#14B8A6]/15 text-[#0F766E] dark:text-[#2DD4BF] text-xs font-mono font-semibold rounded-md border border-[#0F766E]/20 dark:border-[#2DD4BF]/25 tabular-nums">
              #{String(currentIndex + 1).padStart(2, '0')} · {cs.category || 'Case Study'}
            </span>
            {cs.tier && (
              <span className="px-2.5 py-1 bg-[#E06D53]/10 dark:bg-[#F59E0B]/15 text-[#C8563D] dark:text-[#F59E0B] text-xs font-semibold rounded-md border border-[#E06D53]/25 dark:border-[#F59E0B]/30">
                {cs.tier}
              </span>
            )}
          </div>

          <h1 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#181A20] dark:text-[#F3F4F6] leading-[1.1]">
            {project.title}
            {isSpec && (
              <span className="block mt-2 text-lg sm:text-2xl font-semibold tracking-[-0.015em] text-[#0F766E] dark:text-[#2DD4BF]">
                Technical Specification
              </span>
            )}
          </h1>

          <p className="text-base sm:text-lg text-[#5A606E] dark:text-[#A1A8B5] leading-relaxed max-w-[65ch]">
            {project.description}
          </p>

          {/* Action Bar */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-[#0F766E] hover:bg-[#115E59] text-white text-sm font-semibold shadow-sm shadow-[#0F766E]/20 transition-colors cursor-pointer"
              >
                <span>Live Deployment</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            )}

            <Link
              href={isSpec ? caseStudyHref : specHref}
              className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl bg-[#F1EFEA] dark:bg-[#171A23] hover:bg-[#E8E5DD] dark:hover:bg-[#232836] border border-[rgba(24,26,32,0.12)] dark:border-white/15 text-[#181A20] dark:text-[#F3F4F6] text-sm font-semibold transition-colors cursor-pointer"
            >
              {isSpec ? (
                <>
                  <BookOpen className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
                  <span>Read Case Study</span>
                </>
              ) : (
                <>
                  <FileCode2 className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
                  <span>Technical Spec</span>
                </>
              )}
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 min-h-[44px] px-3 py-2 text-sm font-medium text-[#5A606E] dark:text-[#A1A8B5] hover:text-[#181A20] dark:hover:text-white transition-colors cursor-pointer"
            >
              <span>Discuss This Build</span>
            </Link>
          </div>

          {cs.demoHint && (
            <p className="inline-flex items-start gap-2 pt-1 text-xs sm:text-[13px] text-[#5A606E] dark:text-[#A1A8B5] leading-relaxed max-w-[68ch]">
              <Info className="w-4 h-4 mt-0.5 shrink-0 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
              <span>{cs.demoHint}</span>
            </p>
          )}
        </header>

        {/* Executive Spec Strip */}
        <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 py-4 px-5 rounded-xl border border-[rgba(24,26,32,0.08)] dark:border-white/10 bg-[#F1EFEA]/65 dark:bg-[#171A23]">
          <div className="space-y-0.5">
            <dt className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#6E7482] dark:text-[#7C8393]">
              Role
            </dt>
            <dd className="text-xs sm:text-sm font-semibold text-[#181A20] dark:text-[#F3F4F6]">
              {cs.role || 'Full-Stack Engineer'}
            </dd>
          </div>
          <div className="space-y-0.5">
            <dt className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#6E7482] dark:text-[#7C8393]">
              Architecture
            </dt>
            <dd className="text-xs sm:text-sm font-semibold text-[#181A20] dark:text-[#F3F4F6]">
              {architectureType}
            </dd>
          </div>
          <div className="space-y-0.5">
            <dt className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#6E7482] dark:text-[#7C8393]">
              Primary Stack
            </dt>
            <dd className="text-xs sm:text-sm font-semibold text-[#181A20] dark:text-[#F3F4F6]">
              {project.technologies.slice(0, 3).join(' · ')}
            </dd>
          </div>
          <div className="space-y-0.5">
            <dt className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#6E7482] dark:text-[#7C8393]">
              Status
            </dt>
            <dd className="text-xs sm:text-sm font-semibold text-emerald-700 dark:text-emerald-400">
              {project.liveUrl ? 'Live in Production' : 'Completed Build'}
            </dd>
          </div>
        </dl>

        {/* Real Route-Backed Segmented Navigation (Pure Server Links — Zero Client JS) */}
        <nav
          aria-label="Project documentation view"
          className="inline-flex flex-wrap gap-1 p-1 rounded-xl bg-[#F1EFEA] dark:bg-[#171A23] border border-[rgba(24,26,32,0.09)] dark:border-white/10"
        >
          <Link
            href={caseStudyHref}
            aria-current={!isSpec ? 'page' : undefined}
            className={`inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
              !isSpec
                ? 'bg-[#FFFFFF] dark:bg-[#0F1117] text-[#181A20] dark:text-[#F3F4F6] shadow-sm border border-[rgba(24,26,32,0.08)] dark:border-white/10'
                : 'text-[#5A606E] dark:text-[#A1A8B5] hover:text-[#181A20] dark:hover:text-white'
            }`}
          >
            <BookOpen className="w-4 h-4" aria-hidden="true" />
            <span>Case Study</span>
          </Link>
          <Link
            href={specHref}
            aria-current={isSpec ? 'page' : undefined}
            className={`inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
              isSpec
                ? 'bg-[#FFFFFF] dark:bg-[#0F1117] text-[#0F766E] dark:text-[#2DD4BF] shadow-sm border border-[rgba(24,26,32,0.08)] dark:border-white/10'
                : 'text-[#5A606E] dark:text-[#A1A8B5] hover:text-[#181A20] dark:hover:text-white'
            }`}
          >
            <FileCode2 className="w-4 h-4" aria-hidden="true" />
            <span>Technical Spec</span>
          </Link>
        </nav>

        {/* Active View Content */}
        {children}

        {/* Internal Linking for Related Projects */}
        <nav
          aria-label="Next and previous projects"
          className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-8 border-t border-[rgba(24,26,32,0.08)] dark:border-white/10"
        >
          {prevProject ? (
            <Link
              href={`/projects/${prevProject.slug}${isSpec ? '/spec' : ''}`}
              className="p-4 rounded-xl border border-[rgba(24,26,32,0.08)] dark:border-white/10 bg-[#F1EFEA]/80 dark:bg-[#171A23] hover:bg-[#E8E5DD] dark:hover:bg-[#1D212D] hover:border-[#0F766E]/35 dark:hover:border-[#2DD4BF]/35 transition-colors flex flex-col gap-1 cursor-pointer"
            >
              <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#0F766E] dark:text-[#2DD4BF]">
                ← Previous {isSpec ? 'Spec' : 'Case Study'}
              </span>
              <span className="text-sm sm:text-base font-bold text-[#181A20] dark:text-[#F3F4F6] truncate">
                {prevProject.title}
              </span>
            </Link>
          ) : (
            <div className="hidden sm:block" />
          )}

          {nextProject && (
            <Link
              href={`/projects/${nextProject.slug}${isSpec ? '/spec' : ''}`}
              className="p-4 rounded-xl border border-[rgba(24,26,32,0.08)] dark:border-white/10 bg-[#F1EFEA]/80 dark:bg-[#171A23] hover:bg-[#E8E5DD] dark:hover:bg-[#1D212D] hover:border-[#0F766E]/35 dark:hover:border-[#2DD4BF]/35 transition-colors flex flex-col gap-1 sm:text-right w-full cursor-pointer"
            >
              <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#0F766E] dark:text-[#2DD4BF]">
                Next {isSpec ? 'Spec' : 'Case Study'} →
              </span>
              <span className="text-sm sm:text-base font-bold text-[#181A20] dark:text-[#F3F4F6] truncate">
                {nextProject.title}
              </span>
            </Link>
          )}
        </nav>

        {/* Minimal Footer */}
        <footer className="pt-10 pb-24 border-t border-[rgba(24,26,32,0.08)] dark:border-white/10 text-center text-sm text-[#5A606E] dark:text-[#A1A8B5]">
          <p>© {new Date().getFullYear()} Tafsir Chowdhury. All rights reserved.</p>
        </footer>
      </main>

      {/* Floating Bottom Dock */}
      <Dock />
    </div>
  );
}
