'use client';
import { motion } from 'framer-motion';
import { personalInfo } from '@/data/portfolio';

const engineeringPillars = [
  {
    title: 'Clean Architecture',
    detail: 'Modular monorepos, type-safe REST & App Router APIs, and maintainable component systems.',
  },
  {
    title: 'Lightning Performance',
    detail: 'Static prerendering, edge caching, optimized imagery, and disciplined Core Web Vitals.',
  },
  {
    title: 'Production Security',
    detail: 'Split-token auth, RBAC access controls, CSRF hardening, and distributed rate limiting.',
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="pt-10 border-t border-[rgba(24,26,32,0.08)] dark:border-white/10"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-start">
        {/* Left Column: Narrative Bio */}
        <div className="md:col-span-7 space-y-4">
          <motion.h2
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="text-2xl sm:text-[1.75rem] font-bold tracking-[-0.02em] text-[#181A20] dark:text-[#F3F4F6]"
          >
            About
          </motion.h2>

          <div className="space-y-4 text-base leading-[1.7] text-[#5A606E] dark:text-[#A1A8B5] max-w-[65ch]">
            <p>{personalInfo.bio}</p>
            <p>
              As the founder of{' '}
              <span className="font-semibold text-[#181A20] dark:text-[#F3F4F6]">BOONEC</span>, I
              architect modern web applications, scalable SaaS platforms, and bespoke digital
              products focused on clean design, fast performance, and dependable engineering.
            </p>
          </div>
        </div>

        {/* Right Column: Hairline Engineering Pillars Ledger (breaks 3-card repetition) */}
        <div className="md:col-span-5">
          <h3 className="text-xs font-mono uppercase tracking-[0.14em] text-[#6E7482] dark:text-[#7C8393] mb-3">
            Engineering Standards
          </h3>
          <dl className="border-y border-[rgba(24,26,32,0.09)] dark:border-white/10 divide-y divide-[rgba(24,26,32,0.08)] dark:divide-white/10">
            {engineeringPillars.map((pillar) => (
              <div key={pillar.title} className="py-3.5 space-y-1">
                <dt className="text-sm font-semibold text-[#181A20] dark:text-[#F3F4F6]">
                  {pillar.title}
                </dt>
                <dd className="text-xs sm:text-[13px] leading-relaxed text-[#5A606E] dark:text-[#A1A8B5]">
                  {pillar.detail}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
