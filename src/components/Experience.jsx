'use client';
import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, Building2, Code2, Rocket, ExternalLink, ChevronDown } from 'lucide-react';
import { experience } from '@/data/portfolio';

const companyIcons = {
  'BOONEC': Rocket,
  'Smart Youth ICT': Building2,
  'Shwapner Thikana LTD': Building2,
  'University Project': Code2,
};

export default function Experience() {
  const [expandedId, setExpandedId] = useState(null);

  const toggleExpand = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="experience"
      className="pt-10 border-t border-[rgba(24,26,32,0.08)] dark:border-white/10 space-y-6"
    >
      <div className="flex items-baseline justify-between gap-4">
        <motion.h2
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="text-2xl sm:text-[1.75rem] font-bold tracking-[-0.02em] text-[#181A20] dark:text-[#F3F4F6]"
        >
          Work Experience
        </motion.h2>
        <span className="text-xs font-mono text-[#6E7482] dark:text-[#7C8393] tabular-nums">
          {experience.length} Roles
        </span>
      </div>

      {/* Hairline-Ruled Career Ledger */}
      <div className="rounded-2xl border border-[rgba(24,26,32,0.09)] dark:border-white/10 bg-[#F1EFEA]/70 dark:bg-[#171A23] divide-y divide-[rgba(24,26,32,0.08)] dark:divide-white/10 overflow-hidden">
        {experience.map((exp, idx) => {
          const itemKey = exp.id || idx;
          const Icon = companyIcons[exp.company] || Briefcase;
          const hasDetails = Boolean(exp.description || (exp.achievements && exp.achievements.length > 0));
          const isExpanded = expandedId === itemKey;

          return (
            <div
              key={itemKey}
              className="p-4 sm:px-6 sm:py-5 transition-colors hover:bg-[#E8E5DD]/60 dark:hover:bg-[#1D212D]"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                {/* Left: Logo & Role Info */}
                <div className="flex items-start sm:items-center gap-4 min-w-0 flex-1">
                  <a
                    href={exp.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-11 h-11 rounded-xl bg-white dark:bg-[#0F1117] border border-[rgba(24,26,32,0.08)] dark:border-white/10 flex items-center justify-center shrink-0 overflow-hidden p-1.5 transition-transform duration-200 hover:scale-105 cursor-pointer"
                    aria-label={`${exp.company} website`}
                  >
                    {exp.logo ? (
                      <div className="relative w-full h-full">
                        <Image
                          src={exp.logo}
                          alt={exp.company}
                          fill
                          sizes="44px"
                          unoptimized={exp.logo.endsWith('.svg')}
                          className="object-contain"
                        />
                      </div>
                    ) : (
                      <Icon className="w-5 h-5 text-[#181A20] dark:text-[#F3F4F6]" aria-hidden="true" />
                    )}
                  </a>

                  <div className="space-y-0.5 min-w-0">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <a
                        href={exp.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/link text-base font-bold text-[#181A20] dark:text-[#F3F4F6] leading-snug hover:text-[#4F46E5] dark:hover:text-[#818CF8] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <span>{exp.company}</span>
                        <ExternalLink
                          className="w-3.5 h-3.5 text-[#6E7482] dark:text-[#7C8393] group-hover/link:text-[#4F46E5] dark:group-hover/link:text-[#818CF8] transition-colors"
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                    <p className="text-sm text-[#5A606E] dark:text-[#A1A8B5]">
                      {exp.position}
                    </p>
                  </div>
                </div>

                {/* Right: Tabular Duration + Expand Control */}
                <div className="flex items-center gap-2.5 shrink-0 self-start sm:self-auto pl-[60px] sm:pl-0">
                  <span className="text-xs font-mono text-[#5A606E] dark:text-[#A1A8B5] tabular-nums">
                    {exp.duration}
                  </span>

                  {hasDetails && (
                    <button
                      type="button"
                      onClick={() => toggleExpand(itemKey)}
                      aria-expanded={isExpanded}
                      aria-label={`${isExpanded ? 'Hide' : 'Show'} details for ${exp.company}`}
                      className="inline-flex items-center justify-center min-w-[40px] min-h-[40px] sm:min-w-[36px] sm:min-h-[36px] rounded-lg bg-[#FAF9F6] dark:bg-[#0F1117] text-[#5A606E] dark:text-[#A1A8B5] hover:text-[#4F46E5] dark:hover:text-[#818CF8] border border-[rgba(24,26,32,0.09)] dark:border-white/10 transition-colors cursor-pointer"
                    >
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
                        aria-hidden="true"
                      />
                    </button>
                  )}
                </div>
              </div>

              {/* Expandable Details Drawer */}
              <AnimatePresence initial={false}>
                {hasDetails && isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="pt-4 mt-4 sm:pl-[60px] border-t border-[rgba(24,26,32,0.07)] dark:border-white/10 space-y-2.5 text-sm text-[#5A606E] dark:text-[#A1A8B5]">
                      {exp.description && <p className="leading-relaxed max-w-[65ch]">{exp.description}</p>}
                      {exp.achievements && exp.achievements.length > 0 && (
                        <ul className="space-y-1.5 pl-4 list-disc marker:text-[#4F46E5] dark:marker:text-[#818CF8]">
                          {exp.achievements.map((item, i) => (
                            <li key={i} className="leading-relaxed">
                              {item}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
