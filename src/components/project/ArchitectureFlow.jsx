import { ArrowRight, ArrowDown } from 'lucide-react';

export default function ArchitectureFlow({ steps = [] }) {
  if (!steps.length) return null;

  return (
    <ol
      aria-label="System architecture data flow"
      className="grid grid-cols-1 md:grid-cols-5 gap-3 md:gap-2 items-stretch"
    >
      {steps.map((node, index) => {
        const isLast = index === steps.length - 1;
        return (
          <li key={node.step} className="flex flex-col md:flex-row items-center gap-2 h-full">
            <div className="w-full h-full flex flex-col justify-between p-4 rounded-xl bg-[#F1EFEA]/80 dark:bg-[#171A23] border border-[rgba(24,26,32,0.09)] dark:border-white/10">
              <div className="space-y-1.5">
                <span className="block text-[11px] font-mono text-[#0F766E] dark:text-[#2DD4BF] tabular-nums">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="text-xs sm:text-[13px] font-bold text-[#181A20] dark:text-[#F3F4F6] leading-snug">
                  {node.step}
                </h3>
              </div>
              <p className="mt-2 text-[11.5px] leading-relaxed text-[#5A606E] dark:text-[#A1A8B5]">
                {node.detail}
              </p>
            </div>

            {!isLast && (
              <span className="shrink-0 text-[#6E7482] dark:text-[#7C8393]" aria-hidden="true">
                <ArrowDown className="w-4 h-4 md:hidden" />
                <ArrowRight className="w-4 h-4 hidden md:block" />
              </span>
            )}
          </li>
        );
      })}
    </ol>
  );
}
