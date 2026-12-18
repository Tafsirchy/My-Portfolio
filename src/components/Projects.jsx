'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { projects } from '@/data/portfolio';
import ProjectCard from '@/components/ProjectCard';

export default function Projects() {
  const featuredProjects = projects.slice(0, 4);

  return (
    <section
      id="projects"
      className="pt-10 border-t border-[rgba(24,26,32,0.08)] dark:border-white/10 space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div className="space-y-1">
          <motion.h2
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="text-2xl sm:text-[1.75rem] font-bold tracking-[-0.02em] text-[#181A20] dark:text-[#F3F4F6]"
          >
            Featured Projects
          </motion.h2>
          <p className="text-sm sm:text-base text-[#5A606E] dark:text-[#A1A8B5]">
            Selected full-stack platforms, e-commerce systems, and SaaS builds.
          </p>
        </div>

        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 text-xs font-mono text-[#4F46E5] dark:text-[#818CF8] hover:underline underline-offset-4 shrink-0 cursor-pointer"
        >
          <span>View all {projects.length}</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {featuredProjects.map((project, idx) => (
          <motion.div
            key={project.slug || project.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
          >
            <ProjectCard project={project} />
          </motion.div>
        ))}
      </div>

      {projects.length > 4 && (
        <div className="pt-2 flex justify-center">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 min-h-[44px] px-6 py-2.5 rounded-full text-sm font-semibold bg-[#181A20] dark:bg-white text-[#FAF9F6] dark:text-[#181A20] hover:bg-[#4F46E5] dark:hover:bg-[#818CF8] dark:hover:text-[#0F1117] transition-colors cursor-pointer"
          >
            <span>Explore All {projects.length} Projects</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      )}
    </section>
  );
}
