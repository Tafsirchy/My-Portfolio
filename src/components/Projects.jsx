'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { projects } from '@/data/portfolio';
import ProjectCard from '@/components/ProjectCard';

export default function Projects() {
  const featuredProjects = projects.slice(0, 4);

  return (
    <section id="projects" className="space-y-6">
      <div className="space-y-1.5">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-[#4F46E5] dark:bg-[#6366F1]" />
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3 }}
            className="text-2xl font-bold tracking-tight text-[#181A20] dark:text-[#F3F4F6]"
          >
            Featured Projects
          </motion.h2>
        </div>
        <p className="text-sm sm:text-base text-[#5A606E] dark:text-[#9CA3AF]">
          Selected full-stack web applications, e-commerce platforms, and SaaS products.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {featuredProjects.map((project, idx) => (
          <motion.div
            key={project.slug || project.id}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: idx * 0.05 }}
          >
            <ProjectCard project={project} />
          </motion.div>
        ))}
      </div>

      {/* View All Projects Button */}
      {projects.length > 4 && (
        <div className="pt-2 text-center">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold bg-[#181A20] dark:bg-white text-[#FAF9F6] dark:text-[#181A20] hover:bg-[#4F46E5] dark:hover:bg-[#6366F1] dark:hover:text-white shadow-md transition-all hover:scale-105"
          >
            View All {projects.length} Projects
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      )}
    </section>
  );
}
