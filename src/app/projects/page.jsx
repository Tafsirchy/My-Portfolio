import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { getAllProjects } from '@/data/portfolio';
import Dock from '@/components/Dock';
import ProjectCard from '@/components/ProjectCard';

export const metadata = {
  title: 'All Projects & Case Studies',
  description:
    'Comprehensive showcase of full-stack web applications, e-commerce platforms, and SaaS products built by Tafsir Chowdhury.',
  alternates: {
    canonical: '/projects',
  },
  openGraph: {
    title: 'All Projects & Case Studies | Tafsir Chowdhury',
    description:
      'Explore full-stack web applications, Next.js platforms, and scalable products engineered with modern tech stacks.',
    url: '/projects',
  },
};

export default function ProjectsPage() {
  const allProjects = getAllProjects();

  return (
    <div className="min-h-screen bg-[#FAF9F6] dark:bg-[#0F1117] text-[#181A20] dark:text-[#F3F4F6] font-sans selection:bg-[#4F46E5] selection:text-white transition-colors duration-200">
      <main id="main-content" className="max-w-4xl mx-auto px-4 sm:px-8 lg:px-12 py-6 sm:py-20 space-y-8 sm:space-y-10">
        
        {/* Navigation Breadcrumb */}
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#4F46E5] dark:text-[#6366F1] hover:text-[#4338CA] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
        </div>

        {/* Heading */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-[#4F46E5] dark:bg-[#6366F1]" />
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#181A20] dark:text-[#F3F4F6]">
              All Projects &amp; Case Studies
            </h1>
          </div>
          <p className="text-base text-[#5A606E] dark:text-[#9CA3AF] max-w-2xl">
            A comprehensive list of full-stack applications, client solutions, and digital products I&apos;ve designed and engineered.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          {allProjects.map((project) => (
            <ProjectCard key={project.slug || project.id} project={project} />
          ))}
        </div>

        {/* Minimal Footer */}
        <footer className="pt-10 pb-24 border-t border-[rgba(24,26,32,0.07)] dark:border-white/10 text-center text-sm text-[#5A606E] dark:text-[#9CA3AF]">
          <p>© {new Date().getFullYear()} Tafsir Chowdhury. All rights reserved.</p>
        </footer>
      </main>

      <Dock />
    </div>
  );
}
