import Image from 'next/image';
import { ShieldCheck, CheckCircle2 } from 'lucide-react';
import ArchitectureFlow from '@/components/project/ArchitectureFlow';

export default function CaseStudyView({ project }) {
  const cs = project.caseStudy || {};
  const architectureType = project.architecture || 'Unified Full-Stack Application';

  return (
    <div className="space-y-12">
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
    </div>
  );
}
