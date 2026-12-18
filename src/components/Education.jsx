'use client';
import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { GraduationCap, Award, ExternalLink, ChevronDown } from 'lucide-react';
import { education } from '@/data/portfolio';

export default function Education() {
  const [expandedId, setExpandedId] = useState(null);

  const toggleExpand = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  // Separate academic degrees (ids 1-3) from verified credentials (ids 4-6)
  const academicItems = education.filter((item) => [1, 2, 3].includes(item.id));
  const credentialItems = education.filter((item) => ![1, 2, 3].includes(item.id));

  const renderItem = (edu, idx, FallbackIcon, isAcademic) => {
    const itemKey = edu.id || idx;
    const badges = [
      edu.gpa && `CGPA: ${edu.gpa}`,
      edu.level,
      edu.hours,
      edu.issuer && `Issued by ${edu.issuer}`,
    ].filter(Boolean);
    const hasDetails = Boolean(edu.description || badges.length > 0);
    const isExpanded = expandedId === itemKey;

    return (
      <div
        key={itemKey}
        className={`relative ${
          isAcademic
            ? 'pl-6 pb-6 last:pb-0 border-l border-[rgba(24,26,32,0.14)] dark:border-white/15'
            : 'p-4 rounded-xl bg-[#F1EFEA]/75 dark:bg-[#171A23] border border-[rgba(24,26,32,0.08)] dark:border-white/10 hover:border-[#E06D53]/40 dark:hover:border-[#F59E0B]/40 transition-colors'
        }`}
      >
        {isAcademic && (
          <span
            aria-hidden="true"
            className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-[#FAF9F6] dark:bg-[#0F1117] border-2 border-[#E06D53] dark:border-[#F59E0B]"
          />
        )}

        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 min-w-0 flex-1">
            <a
              href={edu.url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-white dark:bg-[#0F1117] border border-[rgba(24,26,32,0.08)] dark:border-white/10 flex items-center justify-center shrink-0 overflow-hidden p-1.5 transition-transform duration-200 hover:scale-105 cursor-pointer"
              aria-label={`${edu.institution} website`}
            >
              {edu.logo ? (
                <div className="relative w-full h-full">
                  <Image
                    src={edu.logo}
                    alt={edu.institution}
                    fill
                    sizes="40px"
                    unoptimized={edu.logo.endsWith('.svg')}
                    className="object-contain"
                  />
                </div>
              ) : (
                <FallbackIcon className="w-4 h-4 text-[#C8563D] dark:text-[#F59E0B]" aria-hidden="true" />
              )}
            </a>

            <div className="space-y-0.5 min-w-0">
              <a
                href={edu.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link text-[15px] font-bold text-[#181A20] dark:text-[#F3F4F6] leading-snug hover:text-[#C8563D] dark:hover:text-[#F59E0B] transition-colors inline-flex items-baseline gap-1.5 cursor-pointer"
              >
                <span>{edu.institution}</span>
                <ExternalLink
                  className="w-3 h-3 shrink-0 text-[#6E7482] dark:text-[#7C8393] group-hover/link:text-[#C8563D] dark:group-hover/link:text-[#F59E0B] transition-colors self-center"
                  aria-hidden="true"
                />
              </a>
              <p className="text-xs sm:text-[13px] text-[#5A606E] dark:text-[#A1A8B5] leading-relaxed">
                {edu.degree}
              </p>
              <span className="inline-block text-[11px] font-mono text-[#6E7482] dark:text-[#7C8393] tabular-nums pt-0.5">
                {edu.duration}
              </span>
            </div>
          </div>

          {hasDetails && (
            <button
              type="button"
              onClick={() => toggleExpand(itemKey)}
              aria-expanded={isExpanded}
              aria-label={`${isExpanded ? 'Hide' : 'Show'} details for ${edu.institution}`}
              className="inline-flex items-center justify-center min-w-[36px] min-h-[36px] rounded-lg bg-[#FAF9F6] dark:bg-[#0F1117] text-[#5A606E] dark:text-[#A1A8B5] hover:text-[#C8563D] dark:hover:text-[#F59E0B] border border-[rgba(24,26,32,0.09)] dark:border-white/10 shrink-0 transition-colors cursor-pointer"
            >
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>
          )}
        </div>

        <AnimatePresence initial={false}>
          {hasDetails && isExpanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <div className="pt-3 mt-3 border-t border-[rgba(24,26,32,0.07)] dark:border-white/10 space-y-2.5 text-xs sm:text-[13px] text-[#5A606E] dark:text-[#A1A8B5]">
                {edu.description && <p className="leading-relaxed">{edu.description}</p>}
                {badges.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {badges.map((badge) => (
                      <span
                        key={badge}
                        className="px-2 py-0.5 rounded-md bg-[#FAF9F6] dark:bg-[#0F1117] border border-[rgba(24,26,32,0.08)] dark:border-white/10 text-[11px] font-medium text-[#181A20] dark:text-[#F3F4F6]"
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
      </div>
    );
  };

  return (
    <section
      id="education"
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
          Education &amp; Certifications
        </motion.h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
        {/* Track 1: Academic Foundation */}
        <div className="lg:col-span-6 space-y-4">
          <h3 className="text-xs font-mono uppercase tracking-[0.14em] text-[#6E7482] dark:text-[#7C8393]">
            Academic Path
          </h3>
          <div className="pl-1.5">
            {academicItems.map((edu, idx) => renderItem(edu, idx, GraduationCap, true))}
          </div>
        </div>

        {/* Track 2: Verified Certifications */}
        <div className="lg:col-span-6 space-y-4">
          <h3 className="text-xs font-mono uppercase tracking-[0.14em] text-[#6E7482] dark:text-[#7C8393]">
            Verified Credentials
          </h3>
          <div className="space-y-3">
            {credentialItems.map((edu, idx) => renderItem(edu, idx, Award, false))}
          </div>
        </div>
      </div>
    </section>
  );
}
