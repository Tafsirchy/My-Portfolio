import {
  ArrowRight,
  Lock,
  FolderTree,
  Users,
  GitBranch,
  Database,
  Server,
  ShieldCheck,
  PlayCircle,
} from 'lucide-react';

export default function TechnicalSpecView({ spec }) {
  if (!spec) return null;

  return (
    <div className="space-y-10">
      {/* Transparency Notice */}
      <div className="flex flex-col sm:flex-row sm:items-start gap-3 p-4 rounded-xl bg-[#F1EFEA]/90 dark:bg-[#171A23] border border-[rgba(24,26,32,0.1)] dark:border-white/10">
        <Lock className="w-4 h-4 mt-0.5 shrink-0 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
        <div className="space-y-1 text-xs sm:text-sm">
          <p className="font-semibold text-[#181A20] dark:text-[#F3F4F6]">
            {spec.visibility || 'Private Repository'} — Public Technical Specification
          </p>
          <p className="text-[#5A606E] dark:text-[#A1A8B5] leading-relaxed">
            Source code is kept private. This structured dossier replaces the repository README with the verified module structure, RBAC matrix, domain state machines, API surface, and verification checks.
          </p>
        </div>
      </div>

      {/* Technical Summary */}
      <section className="space-y-2">
        <h2 className="text-lg font-bold tracking-[-0.015em] text-[#181A20] dark:text-[#F3F4F6]">
          System Overview
        </h2>
        <p className="text-sm sm:text-[15px] text-[#5A606E] dark:text-[#A1A8B5] leading-relaxed max-w-[68ch]">
          {spec.summary}
        </p>
      </section>

      {/* Module / Repository Structure */}
      {spec.repoStructure && (
        <section className="space-y-3 pt-6 border-t border-[rgba(24,26,32,0.08)] dark:border-white/10">
          <h2 className="text-base sm:text-lg font-bold tracking-[-0.015em] text-[#181A20] dark:text-[#F3F4F6] inline-flex items-center gap-2">
            <FolderTree className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
            <span>Repository &amp; Module Structure</span>
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-[rgba(24,26,32,0.1)] dark:border-white/10 bg-[#F1EFEA] dark:bg-[#141720] p-4 sm:p-5">
            <pre className="text-xs leading-relaxed font-mono text-[#181A20] dark:text-[#E5E7EB] whitespace-pre">
              {spec.repoStructure}
            </pre>
          </div>
        </section>
      )}

      {/* Roles & Permissions Matrix */}
      {spec.roles && spec.roles.length > 0 && (
        <section className="space-y-3 pt-6 border-t border-[rgba(24,26,32,0.08)] dark:border-white/10">
          <h2 className="text-base sm:text-lg font-bold tracking-[-0.015em] text-[#181A20] dark:text-[#F3F4F6] inline-flex items-center gap-2">
            <Users className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
            <span>Roles &amp; Permissions Matrix</span>
          </h2>

          <div className="hidden md:block overflow-hidden rounded-2xl border border-[rgba(24,26,32,0.09)] dark:border-white/10">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#F1EFEA] dark:bg-[#171A23] border-b border-[rgba(24,26,32,0.09)] dark:border-white/10 text-[11px] font-mono uppercase tracking-[0.12em] text-[#5A606E] dark:text-[#A1A8B5]">
                  <th className="py-3 px-4 w-[24%]">Role</th>
                  <th className="py-3 px-4 w-[24%]">Workspace / Scope</th>
                  <th className="py-3 px-4 w-[52%]">Primary Capabilities</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[rgba(24,26,32,0.08)] dark:divide-white/10 text-sm">
                {spec.roles.map((r) => (
                  <tr key={r.role} className="bg-[#FAF9F6] dark:bg-[#0F1117] align-top">
                    <td className="py-3.5 px-4 font-mono text-xs sm:text-[13px] font-semibold text-[#181A20] dark:text-[#F3F4F6]">
                      {r.role}
                    </td>
                    <td className="py-3.5 px-4 text-xs sm:text-sm text-[#0F766E] dark:text-[#2DD4BF] font-medium">
                      {r.scope}
                    </td>
                    <td className="py-3.5 px-4 text-[#5A606E] dark:text-[#A1A8B5] leading-relaxed">
                      {r.access}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="md:hidden divide-y divide-[rgba(24,26,32,0.09)] dark:divide-white/10 rounded-2xl border border-[rgba(24,26,32,0.09)] dark:border-white/10 overflow-hidden">
            {spec.roles.map((r) => (
              <div key={r.role} className="p-4 space-y-1 bg-[#F1EFEA]/55 dark:bg-[#171A23]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-[#181A20] dark:text-[#F3F4F6]">
                    {r.role}
                  </span>
                  <span className="text-[11px] font-medium text-[#0F766E] dark:text-[#2DD4BF]">
                    {r.scope}
                  </span>
                </div>
                <p className="text-xs text-[#5A606E] dark:text-[#A1A8B5] leading-relaxed">
                  {r.access}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Domain State Machines */}
      {spec.stateMachines && spec.stateMachines.length > 0 && (
        <section className="space-y-4 pt-6 border-t border-[rgba(24,26,32,0.08)] dark:border-white/10">
          <h2 className="text-base sm:text-lg font-bold tracking-[-0.015em] text-[#181A20] dark:text-[#F3F4F6] inline-flex items-center gap-2">
            <GitBranch className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
            <span>Domain State Machines</span>
          </h2>
          <div className="space-y-3">
            {spec.stateMachines.map((sm) => (
              <div
                key={sm.title}
                className="p-4 rounded-xl bg-[#F1EFEA]/70 dark:bg-[#171A23] border border-[rgba(24,26,32,0.08)] dark:border-white/10 space-y-2.5"
              >
                <p className="text-xs font-mono uppercase tracking-[0.12em] text-[#6E7482] dark:text-[#7C8393]">
                  {sm.title}
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  {sm.flow.map((state, idx) => (
                    <span key={state} className="inline-flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded-md bg-[#FFFFFF] dark:bg-[#0F1117] border border-[rgba(24,26,32,0.1)] dark:border-white/12 text-xs font-mono text-[#181A20] dark:text-[#F3F4F6]">
                        {state}
                      </span>
                      {idx < sm.flow.length - 1 && (
                        <ArrowRight className="w-3.5 h-3.5 text-[#6E7482] dark:text-[#7C8393]" aria-hidden="true" />
                      )}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Core Data Models / Entities */}
      {spec.dataModels && spec.dataModels.length > 0 && (
        <section className="space-y-3 pt-6 border-t border-[rgba(24,26,32,0.08)] dark:border-white/10">
          <h2 className="text-base sm:text-lg font-bold tracking-[-0.015em] text-[#181A20] dark:text-[#F3F4F6] inline-flex items-center gap-2">
            <Database className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
            <span>Core Data Entities &amp; Schema</span>
          </h2>
          <div className="flex flex-wrap gap-2">
            {spec.dataModels.map((model) => (
              <span
                key={model}
                className="px-3 py-1.5 rounded-lg bg-[#F1EFEA] dark:bg-[#171A23] border border-[rgba(24,26,32,0.09)] dark:border-white/10 text-xs font-mono text-[#181A20] dark:text-[#F3F4F6]"
              >
                {model}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* API Surface Map */}
      {spec.apiSurface && spec.apiSurface.length > 0 && (
        <section className="space-y-3 pt-6 border-t border-[rgba(24,26,32,0.08)] dark:border-white/10">
          <h2 className="text-base sm:text-lg font-bold tracking-[-0.015em] text-[#181A20] dark:text-[#F3F4F6] inline-flex items-center gap-2">
            <Server className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
            <span>API Surface Overview</span>
          </h2>

          <div className="hidden md:block overflow-hidden rounded-2xl border border-[rgba(24,26,32,0.09)] dark:border-white/10">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#F1EFEA] dark:bg-[#171A23] border-b border-[rgba(24,26,32,0.09)] dark:border-white/10 text-[11px] font-mono uppercase tracking-[0.12em] text-[#5A606E] dark:text-[#A1A8B5]">
                  <th className="py-3 px-4 w-[22%]">Domain</th>
                  <th className="py-3 px-4 w-[38%]">Endpoints</th>
                  <th className="py-3 px-4 w-[40%]">Responsibility</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[rgba(24,26,32,0.08)] dark:divide-white/10 text-sm">
                {spec.apiSurface.map((api) => (
                  <tr key={api.group} className="bg-[#FAF9F6] dark:bg-[#0F1117] align-top">
                    <td className="py-3.5 px-4 font-semibold text-[#181A20] dark:text-[#F3F4F6]">
                      {api.group}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-xs text-[#0F766E] dark:text-[#2DD4BF] leading-relaxed">
                      {api.endpoints}
                    </td>
                    <td className="py-3.5 px-4 text-[#5A606E] dark:text-[#A1A8B5] leading-relaxed">
                      {api.purpose}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="md:hidden divide-y divide-[rgba(24,26,32,0.09)] dark:divide-white/10 rounded-2xl border border-[rgba(24,26,32,0.09)] dark:border-white/10 overflow-hidden">
            {spec.apiSurface.map((api) => (
              <div key={api.group} className="p-4 space-y-1.5 bg-[#F1EFEA]/55 dark:bg-[#171A23]">
                <p className="text-sm font-bold text-[#181A20] dark:text-[#F3F4F6]">{api.group}</p>
                <p className="font-mono text-[11.5px] text-[#0F766E] dark:text-[#2DD4BF] break-words">
                  {api.endpoints}
                </p>
                <p className="text-xs text-[#5A606E] dark:text-[#A1A8B5] leading-relaxed">
                  {api.purpose}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Verification Suite & Live Evaluation Guide */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-[rgba(24,26,32,0.08)] dark:border-white/10">
        {spec.verification && spec.verification.length > 0 && (
          <div className="space-y-3">
            <h2 className="text-base sm:text-lg font-bold tracking-[-0.015em] text-[#181A20] dark:text-[#F3F4F6] inline-flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
              <span>Verification &amp; Quality Suite</span>
            </h2>
            <ul className="space-y-2.5 text-sm text-[#5A606E] dark:text-[#A1A8B5]">
              {spec.verification.map((item) => (
                <li key={item} className="flex items-start gap-2.5 leading-relaxed">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#0F766E] dark:bg-[#2DD4BF] shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {spec.evaluation && spec.evaluation.length > 0 && (
          <div className="space-y-3">
            <h2 className="text-base sm:text-lg font-bold tracking-[-0.015em] text-[#181A20] dark:text-[#F3F4F6] inline-flex items-center gap-2">
              <PlayCircle className="w-4 h-4 text-[#C8563D] dark:text-[#F59E0B]" aria-hidden="true" />
              <span>Live Evaluation Guide</span>
            </h2>
            <dl className="space-y-3">
              {spec.evaluation.map((ev) => (
                <div
                  key={ev.label}
                  className="p-3.5 rounded-xl bg-[#F1EFEA]/70 dark:bg-[#171A23] border border-[rgba(24,26,32,0.08)] dark:border-white/10 space-y-1"
                >
                  <dt className="text-xs font-bold text-[#181A20] dark:text-[#F3F4F6]">
                    {ev.label}
                  </dt>
                  <dd className="text-xs sm:text-[13px] text-[#5A606E] dark:text-[#A1A8B5] leading-relaxed">
                    {ev.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </section>
    </div>
  );
}
