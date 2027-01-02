'use client';
import { useState, useMemo } from 'react';
import ProjectCard from '@/components/ProjectCard';

const CATEGORY_RULES = [
  { id: 'all', label: 'All Projects' },
  {
    id: 'commerce',
    label: 'E-Commerce & SaaS',
    match: (p) =>
      ['smart24-corporate-ecommerce', 'careeros', 'nodly', 'motrubi-ecommerce', 'bristiii-art-gallery', 'bakery-and-co', 'greennest-plant-care'].includes(p.slug),
  },
  {
    id: 'marketplaces',
    label: 'Healthcare & Marketplaces',
    match: (p) =>
      ['fairfix', 'blood-and-life', 'thikkoro', 'mychamber'].includes(p.slug),
  },
  {
    id: 'platforms',
    label: 'PropTech & EdTech',
    match: (p) =>
      ['smart-youth-ict', 'shwapner-thikana-ltd'].includes(p.slug),
  },
];

export default function ProjectsCatalog({ projects }) {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredProjects = useMemo(() => {
    const rule = CATEGORY_RULES.find((c) => c.id === activeCategory);
    if (!rule || !rule.match) return projects;
    return projects.filter(rule.match);
  }, [activeCategory, projects]);

  return (
    <div className="space-y-6">
      {/* Category Filter Toolbar (flex-wrap safe per Chip Reflow rule) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[rgba(24,26,32,0.08)] dark:border-white/10">
        <div
          role="group"
          aria-label="Filter projects by category"
          className="flex flex-wrap gap-2"
        >
          {CATEGORY_RULES.map((category) => {
            const count = category.match
              ? projects.filter(category.match).length
              : projects.length;
            const isSelected = activeCategory === category.id;

            return (
              <button
                key={category.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActiveCategory(category.id)}
                className={`inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#181A20] dark:bg-white text-[#FAF9F6] dark:text-[#181A20]'
                    : 'bg-[#F1EFEA] dark:bg-[#171A23] text-[#5A606E] dark:text-[#A1A8B5] hover:text-[#181A20] dark:hover:text-white border border-[rgba(24,26,32,0.08)] dark:border-white/10'
                }`}
              >
                <span>{category.label}</span>
                <span
                  className={`font-mono text-[11px] tabular-nums ${
                    isSelected ? 'opacity-75' : 'text-[#6E7482] dark:text-[#7C8393]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <span className="text-xs font-mono text-[#6E7482] dark:text-[#7C8393] tabular-nums shrink-0">
          Showing {filteredProjects.length} of {projects.length}
        </span>
      </div>

      {/* Projects Grid */}
      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.slug || project.id} project={project} />
          ))}
        </div>
      ) : (
        <div className="p-10 rounded-2xl border border-[rgba(24,26,32,0.08)] dark:border-white/10 bg-[#F1EFEA]/60 dark:bg-[#171A23] text-center space-y-3">
          <p className="text-sm text-[#5A606E] dark:text-[#A1A8B5]">
            No projects match this filter.
          </p>
          <button
            type="button"
            onClick={() => setActiveCategory('all')}
            className="min-h-[40px] px-4 py-2 rounded-lg bg-[#0F766E] text-white text-xs font-semibold cursor-pointer"
          >
            Reset Filter
          </button>
        </div>
      )}
    </div>
  );
}
