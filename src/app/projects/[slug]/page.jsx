import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ArrowUpRight, Github, Code2 } from 'lucide-react';
import { getAllProjects, getProjectBySlug } from '@/data/portfolio';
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

  const architectureType = project.githubServerUrl
    ? 'Decoupled Frontend & Backend APIs'
    : 'Unified Full-Stack Application';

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
        className="max-w-4xl mx-auto px-4 sm:px-8 lg:px-12 py-8 sm:py-20 space-y-10 sm:space-y-12"
      >
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="flex items-center justify-between text-sm font-semibold">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 min-h-[40px] text-[#4F46E5] dark:text-[#818CF8] hover:text-[#4338CA] dark:hover:text-[#A5B4FC] transition-colors cursor-pointer"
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

        {/* Header */}
        <header className="space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-1 bg-[#4F46E5]/10 dark:bg-[#6366F1]/15 text-[#4F46E5] dark:text-[#818CF8] text-xs font-mono font-semibold rounded-md border border-[#4F46E5]/20 dark:border-[#818CF8]/25">
              Case Study
            </span>
            {project.featured && (
              <span className="px-2.5 py-1 bg-[#E06D53]/10 dark:bg-[#F59E0B]/15 text-[#C8563D] dark:text-[#F59E0B] text-xs font-semibold rounded-md border border-[#E06D53]/25 dark:border-[#F59E0B]/30">
                Featured Build
              </span>
            )}
          </div>

          <h1 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#181A20] dark:text-[#F3F4F6] leading-tight">
            {project.title}
          </h1>

          <p className="text-base sm:text-lg text-[#5A606E] dark:text-[#A1A8B5] leading-relaxed max-w-[65ch]">
            {project.description}
          </p>

          {/* Action Links */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] text-white text-sm font-semibold shadow-sm shadow-[#4F46E5]/20 transition-colors cursor-pointer"
              >
                <span>Live Deployment</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl border border-[rgba(24,26,32,0.1)] dark:border-white/15 bg-[#F1EFEA] dark:bg-[#171A23] hover:bg-[#E8E5DD] dark:hover:bg-[#232836] text-[#181A20] dark:text-[#F3F4F6] text-sm font-semibold transition-colors cursor-pointer"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
                <span>{project.githubServerUrl ? 'Frontend Repo' : 'Source Code'}</span>
              </a>
            )}
            {project.githubServerUrl && (
              <a
                href={project.githubServerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl border border-[rgba(24,26,32,0.1)] dark:border-white/15 bg-[#F1EFEA] dark:bg-[#171A23] hover:bg-[#E8E5DD] dark:hover:bg-[#232836] text-[#181A20] dark:text-[#F3F4F6] text-sm font-semibold transition-colors cursor-pointer"
              >
                <Code2 className="w-4 h-4" aria-hidden="true" />
                <span>Backend Repo</span>
              </a>
            )}
          </div>
        </header>

        {/* Architecture Spec Strip */}
        <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-4 px-5 rounded-xl border border-[rgba(24,26,32,0.08)] dark:border-white/10 bg-[#F1EFEA]/65 dark:bg-[#171A23]">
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
              {project.liveUrl ? 'Live in Production' : 'Open Source Release'}
            </dd>
          </div>
        </dl>

        {/* Media Preview */}
        {project.images && project.images[0] && (
          <section className="overflow-hidden rounded-2xl border border-[rgba(24,26,32,0.1)] dark:border-white/10 bg-[#F1EFEA] dark:bg-[#171A23] shadow-sm">
            <div className="relative aspect-[16/10] w-full">
              <Image
                src={project.images[0]}
                alt={`${project.title} preview screenshot`}
                fill
                sizes="(max-width: 896px) 100vw, 800px"
                priority
                className="object-cover object-top"
              />
            </div>
          </section>
        )}

        {/* Tech Stack */}
        <section className="space-y-3">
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

        {/* Engineering Challenges & Future Roadmap */}
        {(project.challenges || project.futurePlans) && (
          <section className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-6 border-t border-[rgba(24,26,32,0.08)] dark:border-white/10">
            {project.challenges && (
              <div className="p-6 rounded-2xl bg-[#F1EFEA]/80 dark:bg-[#171A23] border border-[rgba(24,26,32,0.08)] dark:border-white/10 space-y-2.5">
                <h3 className="text-base font-bold text-[#181A20] dark:text-[#F3F4F6]">
                  Engineering Challenges &amp; Solutions
                </h3>
                <p className="text-sm text-[#5A606E] dark:text-[#A1A8B5] leading-relaxed">
                  {project.challenges}
                </p>
              </div>
            )}

            {project.futurePlans && (
              <div className="p-6 rounded-2xl bg-[#F1EFEA]/80 dark:bg-[#171A23] border border-[rgba(24,26,32,0.08)] dark:border-white/10 space-y-2.5">
                <h3 className="text-base font-bold text-[#181A20] dark:text-[#F3F4F6]">
                  Planned Roadmap &amp; Enhancements
                </h3>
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
              className="p-4 rounded-xl border border-[rgba(24,26,32,0.08)] dark:border-white/10 bg-[#F1EFEA]/80 dark:bg-[#171A23] hover:bg-[#E8E5DD] dark:hover:bg-[#1D212D] hover:border-[#4F46E5]/35 dark:hover:border-[#818CF8]/35 transition-colors flex flex-col gap-1 cursor-pointer"
            >
              <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#4F46E5] dark:text-[#818CF8]">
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
              className="p-4 rounded-xl border border-[rgba(24,26,32,0.08)] dark:border-white/10 bg-[#F1EFEA]/80 dark:bg-[#171A23] hover:bg-[#E8E5DD] dark:hover:bg-[#1D212D] hover:border-[#4F46E5]/35 dark:hover:border-[#818CF8]/35 transition-colors flex flex-col gap-1 sm:text-right w-full cursor-pointer"
            >
              <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#4F46E5] dark:text-[#818CF8]">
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
