import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ArrowUpRight, ShieldCheck, CheckCircle2, Info } from 'lucide-react';
import { getAllProjects, getProjectBySlug } from '@/data/portfolio';
import ArchitectureFlow from '@/components/ArchitectureFlow';
import Dock from '@/components/Dock';

export async function generateStaticParams() {
  const projects = getAllProjects();
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: 'Project Not Found',
    };
  }

  const title = `${project.title} — Case Study & Architecture`;
  const description = project.description.slice(0, 160);

  return {
    title,
    description,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} — Built by Tafsir Chowdhury`,
      description: project.description,
      url: `/projects/${project.slug}`,
      type: 'article',
      images: [
        {
          url: project.images[0] || '/assets/HeroProfile.png',
          width: 1200,
          height: 630,
          alt: project.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${project.title} | Tafsir Chowdhury`,
      description,
      images: [project.images[0] || '/assets/HeroProfile.png'],
    },
  };
}

export default async function ProjectDetailPage({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const allProjects = getAllProjects();
  const currentIndex = allProjects.findIndex((p) => p.slug === slug);
  const prevProject = currentIndex > 0 ? allProjects[currentIndex - 1] : null;
  const nextProject = currentIndex < allProjects.length - 1 ? allProjects[currentIndex + 1] : null;

  const cs = project.caseStudy || {};
  const architectureType = project.architecture || 'Unified Full-Stack Application';

  const projectSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: project.title,
    description: project.description,
    applicationCategory: 'WebApplication',
    operatingSystem: 'All',
    author: {
      '@type': 'Person',
      name: 'Tafsir Chowdhury',
      url: 'https://tafsirchy.vercel.app',
    },
    url: project.liveUrl || `https://tafsirchy.vercel.app/projects/${project.slug}`,
    keywords: project.technologies.join(', '),
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] dark:bg-[#0F1117] text-[#181A20] dark:text-[#F3F4F6] font-sans transition-colors duration-200">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectSchema) }}
      />

      <main
        id="main-content"
        className="max-w-4xl mx-auto px-4 sm:px-8 lg:px-12 py-8 sm:py-16 space-y-12"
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
              href="/contact"
              className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl bg-[#F1EFEA] dark:bg-[#171A23] hover:bg-[#E8E5DD] dark:hover:bg-[#232836] border border-[rgba(24,26,32,0.09)] dark:border-white/10 text-[#181A20] dark:text-[#F3F4F6] text-sm font-semibold transition-colors cursor-pointer"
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

        {/* Hero Product Visual */}
        {project.images && project.images[0] && (
          <section className="overflow-hidden rounded-2xl border border-[rgba(24,26,32,0.1)] dark:border-white/10 bg-[#F1EFEA] dark:bg-[#171A23] shadow-sm">
            <div className="relative aspect-[16/10] w-full">
              <Image
                src={project.images[0]}
                alt={`${project.title} live interface preview`}
                fill
                sizes="(max-width: 896px) 100vw, 800px"
                priority
                className="object-cover object-top"
              />
            </div>
          </section>
        )}

        {/* Verified Engineering Proof Strip */}
        {cs.highlights && cs.highlights.length > 0 && (
          <section aria-label="Verified project highlights" className="py-6 border-y border-[rgba(24,26,32,0.09)] dark:border-white/10">
            <dl className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {cs.highlights.map((item) => (
                <div key={item.label} className="space-y-1">
                  <dt className="text-lg sm:text-xl font-bold tracking-[-0.02em] text-[#181A20] dark:text-[#F3F4F6] tabular-nums">
                    {item.value}
                  </dt>
                  <dd className="text-xs text-[#5A606E] dark:text-[#A1A8B5] leading-snug">
                    {item.label}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        {/* Problem & Engineering Objective */}
        {(cs.problem || cs.objective) && (
          <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {cs.problem && (
              <div className="space-y-2.5">
                <h2 className="text-lg font-bold tracking-[-0.015em] text-[#181A20] dark:text-[#F3F4F6]">
                  Problem &amp; Context
                </h2>
                <p className="text-sm sm:text-[15px] text-[#5A606E] dark:text-[#A1A8B5] leading-relaxed max-w-[65ch]">
                  {cs.problem}
                </p>
              </div>
            )}
            {cs.objective && (
              <div className="space-y-2.5">
                <h2 className="text-lg font-bold tracking-[-0.015em] text-[#181A20] dark:text-[#F3F4F6]">
                  Product Objective
                </h2>
                <p className="text-sm sm:text-[15px] text-[#5A606E] dark:text-[#A1A8B5] leading-relaxed max-w-[65ch]">
                  {cs.objective}
                </p>
              </div>
            )}
          </section>
        )}

        {/* System Architecture & Data Flow */}
        {cs.architectureFlow && cs.architectureFlow.length > 0 && (
          <section className="space-y-4 pt-8 border-t border-[rgba(24,26,32,0.08)] dark:border-white/10">
            <div className="space-y-1">
              <h2 className="text-lg sm:text-xl font-bold tracking-[-0.015em] text-[#181A20] dark:text-[#F3F4F6]">
                System Architecture &amp; Data Flow
              </h2>
              <p className="text-sm text-[#5A606E] dark:text-[#A1A8B5]">
                {architectureType}
              </p>
            </div>
            <ArchitectureFlow steps={cs.architectureFlow} />
          </section>
        )}

        {/* Engineering Decisions & Trade-offs */}
        {cs.decisions && cs.decisions.length > 0 && (
          <section className="space-y-4 pt-8 border-t border-[rgba(24,26,32,0.08)] dark:border-white/10">
            <h2 className="text-lg sm:text-xl font-bold tracking-[-0.015em] text-[#181A20] dark:text-[#F3F4F6]">
              Key Engineering Decisions &amp; Trade-offs
            </h2>

            {/* Desktop Ruled Table */}
            <div className="hidden md:block overflow-hidden rounded-2xl border border-[rgba(24,26,32,0.09)] dark:border-white/10">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#F1EFEA] dark:bg-[#171A23] border-b border-[rgba(24,26,32,0.09)] dark:border-white/10 text-[11px] font-mono uppercase tracking-[0.12em] text-[#5A606E] dark:text-[#A1A8B5]">
                    <th className="py-3 px-4 w-[28%]">Decision</th>
                    <th className="py-3 px-4 w-[28%]">Alternative Considered</th>
                    <th className="py-3 px-4 w-[44%]">Why It Won</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[rgba(24,26,32,0.08)] dark:divide-white/10 text-sm">
                  {cs.decisions.map((row) => (
                    <tr key={row.decision} className="bg-[#FAF9F6] dark:bg-[#0F1117] align-top">
                      <td className="py-4 px-4 font-semibold text-[#181A20] dark:text-[#F3F4F6] leading-snug">
                        {row.decision}
                      </td>
                      <td className="py-4 px-4 text-[#5A606E] dark:text-[#A1A8B5] leading-relaxed">
                        {row.alternative}
                      </td>
                      <td className="py-4 px-4 text-[#181A20]/90 dark:text-[#E5E7EB] leading-relaxed">
                        {row.rationale}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Stacked Ledger */}
            <div className="md:hidden divide-y divide-[rgba(24,26,32,0.09)] dark:divide-white/10 rounded-2xl border border-[rgba(24,26,32,0.09)] dark:border-white/10 overflow-hidden">
              {cs.decisions.map((row) => (
                <div key={row.decision} className="p-4 space-y-2 bg-[#F1EFEA]/55 dark:bg-[#171A23]">
                  <p className="text-sm font-bold text-[#181A20] dark:text-[#F3F4F6] leading-snug">
                    {row.decision}
                  </p>
                  <p className="text-xs text-[#5A606E] dark:text-[#A1A8B5]">
                    <span className="font-mono uppercase tracking-[0.1em] text-[10px] mr-1.5">Instead of:</span>
                    {row.alternative}
                  </p>
                  <p className="text-xs sm:text-sm text-[#181A20]/90 dark:text-[#E5E7EB] leading-relaxed">
                    {row.rationale}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Security, Testing & Delivery Workflow */}
        {((cs.security && cs.security.length > 0) || (cs.craft && cs.craft.length > 0)) && (
          <section className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-[rgba(24,26,32,0.08)] dark:border-white/10">
            {cs.security && cs.security.length > 0 && (
              <div className="space-y-3">
                <h2 className="text-base sm:text-lg font-bold tracking-[-0.015em] text-[#181A20] dark:text-[#F3F4F6] inline-flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
                  <span>Security &amp; Verification</span>
                </h2>
                <ul className="space-y-2.5 text-sm text-[#5A606E] dark:text-[#A1A8B5]">
                  {cs.security.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 leading-relaxed">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#0F766E] dark:bg-[#2DD4BF] shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {cs.craft && cs.craft.length > 0 && (
              <div className="space-y-3">
                <h2 className="text-base sm:text-lg font-bold tracking-[-0.015em] text-[#181A20] dark:text-[#F3F4F6] inline-flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#C8563D] dark:text-[#F59E0B]" aria-hidden="true" />
                  <span>Delivery Craft &amp; Workflow</span>
                </h2>
                <ul className="space-y-2.5 text-sm text-[#5A606E] dark:text-[#A1A8B5]">
                  {cs.craft.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 leading-relaxed">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#C8563D] dark:bg-[#F59E0B] shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>
        )}

        {/* Technologies & Tooling */}
        <section className="space-y-3 pt-8 border-t border-[rgba(24,26,32,0.08)] dark:border-white/10">
          <h2 className="text-xs font-mono uppercase tracking-[0.16em] text-[#6E7482] dark:text-[#7C8393]">
            Technologies &amp; Tooling
          </h2>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 bg-[#F1EFEA] dark:bg-[#171A23] text-[#181A20] dark:text-[#F3F4F6] text-xs sm:text-sm font-medium rounded-lg border border-[rgba(24,26,32,0.08)] dark:border-white/10"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* Retrospective: Hardest Challenge & Next Iteration */}
        {(project.challenges || project.futurePlans) && (
          <section className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-8 border-t border-[rgba(24,26,32,0.08)] dark:border-white/10">
            {project.challenges && (
              <div className="p-6 rounded-2xl bg-[#F1EFEA]/80 dark:bg-[#171A23] border border-[rgba(24,26,32,0.08)] dark:border-white/10 space-y-2">
                <h2 className="text-base font-bold text-[#181A20] dark:text-[#F3F4F6]">
                  Hardest Engineering Challenge
                </h2>
                <p className="text-sm text-[#5A606E] dark:text-[#A1A8B5] leading-relaxed">
                  {project.challenges}
                </p>
              </div>
            )}

            {project.futurePlans && (
              <div className="p-6 rounded-2xl bg-[#F1EFEA]/80 dark:bg-[#171A23] border border-[rgba(24,26,32,0.08)] dark:border-white/10 space-y-2">
                <h2 className="text-base font-bold text-[#181A20] dark:text-[#F3F4F6]">
                  Next Production Iteration
                </h2>
                <p className="text-sm text-[#5A606E] dark:text-[#A1A8B5] leading-relaxed">
                  {project.futurePlans}
                </p>
              </div>
            )}
          </section>
        )}

        {/* Internal Linking for Related Projects */}
        <nav
          aria-label="Next and previous projects"
          className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-8 border-t border-[rgba(24,26,32,0.08)] dark:border-white/10"
        >
          {prevProject ? (
            <Link
              href={`/projects/${prevProject.slug}`}
              className="p-4 rounded-xl border border-[rgba(24,26,32,0.08)] dark:border-white/10 bg-[#F1EFEA]/80 dark:bg-[#171A23] hover:bg-[#E8E5DD] dark:hover:bg-[#1D212D] hover:border-[#0F766E]/35 dark:hover:border-[#2DD4BF]/35 transition-colors flex flex-col gap-1 cursor-pointer"
            >
              <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#0F766E] dark:text-[#2DD4BF]">
                ← Previous Case Study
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
              href={`/projects/${nextProject.slug}`}
              className="p-4 rounded-xl border border-[rgba(24,26,32,0.08)] dark:border-white/10 bg-[#F1EFEA]/80 dark:bg-[#171A23] hover:bg-[#E8E5DD] dark:hover:bg-[#1D212D] hover:border-[#0F766E]/35 dark:hover:border-[#2DD4BF]/35 transition-colors flex flex-col gap-1 sm:text-right w-full cursor-pointer"
            >
              <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#0F766E] dark:text-[#2DD4BF]">
                Next Case Study →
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
