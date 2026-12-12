'use client';
import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { GraduationCap, Award, BookOpen, Trophy, ExternalLink, ChevronDown } from 'lucide-react';
import { education } from '@/data/portfolio';

const eduIcons = [GraduationCap, Award, Trophy, BookOpen];

export default function Education() {
  const [expandedId, setExpandedId] = useState(null);

  const toggleExpand = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="education" className="space-y-5">
      <div className="flex items-center gap-2">
        <div className="w-2.5 h-2.5 rounded-full bg-[#E06D53] dark:bg-[#F59E0B]" />
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3 }}
          className="text-2xl font-bold tracking-tight text-[#181A20] dark:text-[#F3F4F6]"
        >
          Education &amp; Certifications
        </motion.h2>
      </div>

      <div className="space-y-4">
        {education.map((edu, idx) => {
          const itemKey = edu.id || idx;
          const FallbackIcon = eduIcons[idx % eduIcons.length];
          const badges = [
            edu.gpa && `CGPA: ${edu.gpa}`,
            edu.level,
            edu.hours,
            edu.issuer && `Issued by ${edu.issuer}`,
          ].filter(Boolean);
          const hasDetails = Boolean(edu.description || badges.length > 0);
          const isExpanded = expandedId === itemKey;

          return (
            <motion.div
              key={itemKey}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              className="p-4 sm:p-5 rounded-2xl bg-[#F1EFEA] dark:bg-[#181B24] border border-[rgba(24,26,32,0.07)] dark:border-white/10 hover:border-[#E06D53]/30 dark:hover:border-[#F59E0B]/30 hover:bg-[#E8E5DD] dark:hover:bg-[#222632] shadow-xs transition-all duration-200 group"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                {/* Left: Institution Logo & Info */}
                <div className="flex items-start sm:items-center gap-4 min-w-0 flex-1">
                  <a
                    href={edu.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-full bg-white dark:bg-[#0F1117] border border-[rgba(24,26,32,0.07)] dark:border-white/10 flex items-center justify-center shrink-0 shadow-xs group-hover:scale-105 transition-transform overflow-hidden p-1.5"
                    aria-label={`${edu.institution} website`}
                  >
                    {edu.logo ? (
                      <div className="relative w-full h-full">
                        <Image
                          src={edu.logo}
                          alt={edu.institution}
                          fill
                          sizes="48px"
                          unoptimized={edu.logo.endsWith('.svg')}
                          className="object-contain"
                        />
                      </div>
                    ) : (
                      <FallbackIcon className="w-5 h-5 text-[#E06D53] dark:text-[#F59E0B]" />
                    )}
                  </a>

                  <div className="space-y-0.5 min-w-0">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <a
                        href={edu.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-base font-bold text-[#181A20] dark:text-[#F3F4F6] leading-snug hover:text-[#E06D53] dark:hover:text-[#F59E0B] transition-colors inline-flex items-center gap-1.5"
                      >
                        <span>{edu.institution}</span>
                        <ExternalLink className="w-3.5 h-3.5 text-[#5A606E] dark:text-[#9CA3AF] opacity-60 group-hover:opacity-100 group-hover:text-[#E06D53] dark:group-hover:text-[#F59E0B] transition-all" />
                      </a>
                    </div>
                    <p className="text-sm text-[#5A606E] dark:text-[#9CA3AF] truncate sm:whitespace-normal">
                      {edu.degree}
                    </p>
                  </div>
                </div>

                {/* Right: Duration Badge & Details Toggle */}
                <div className="flex items-center gap-2 shrink-0 self-start sm:self-auto">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-[#FAF9F6] dark:bg-[#0F1117] text-[#5A606E] dark:text-[#9CA3AF] border border-[rgba(24,26,32,0.07)] dark:border-white/10 tabular-nums">
                    {edu.duration}
                  </span>

                  {hasDetails && (
                    <button
                      type="button"
                      onClick={() => toggleExpand(itemKey)}
                      aria-expanded={isExpanded}
                      aria-label={`${isExpanded ? 'Hide' : 'Show'} details for ${edu.institution}`}
                      className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#FAF9F6] dark:bg-[#0F1117] text-[#5A606E] dark:text-[#9CA3AF] hover:text-[#E06D53] dark:hover:text-[#F59E0B] border border-[rgba(24,26,32,0.07)] dark:border-white/10 transition-colors cursor-pointer"
                    >
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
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
                    transition={{ duration: 0.22, ease: 'easeOut' }}
                    className="overflow-hidden"
                  >
                    <div className="pt-3.5 mt-3.5 border-t border-[rgba(24,26,32,0.07)] dark:border-white/10 space-y-2.5 text-xs sm:text-sm text-[#5A606E] dark:text-[#9CA3AF]">
                      {edu.description && <p className="leading-relaxed">{edu.description}</p>}
                      {badges.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {badges.map((badge) => (
                            <span
                              key={badge}
                              className="px-2.5 py-0.5 rounded-md bg-[#FAF9F6] dark:bg-[#0F1117] border border-[rgba(24,26,32,0.07)] dark:border-white/10 text-xs font-semibold text-[#181A20] dark:text-[#F3F4F6]"
                            >
                              {badge}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
