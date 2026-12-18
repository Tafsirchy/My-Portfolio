'use client';
import { motion } from 'framer-motion';
import { Network } from 'lucide-react';
import {
  SiJavascript,
  SiTypescript,
  SiHtml5,
  SiCss3,
  SiPython,
  SiGo,
  SiRust,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiFigma,
  SiNodedotjs,
  SiExpress,
  SiNestjs,
  SiJsonwebtokens,
  SiMongodb,
  SiPostgresql,
  SiMysql,
  SiPrisma,
  SiRedis,
  SiFirebase,
  SiGithub,
  SiVercel,
  SiNetlify,
  SiPostman,
  SiLinux,
} from 'react-icons/si';
import { skills as portfolioSkills } from '@/data/portfolio';

// Authentic Official Multi-Tone Hexagon Logos for C, C++, and C#
function CIcon({ className }) {
  return (
    <svg viewBox="0 0 128 128" className={className} xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path fill="#00599c" d="M118.766 95.82c.89-1.543 1.441-3.28 1.441-4.843V36.78c0-1.558-.55-3.297-1.441-4.84l-55.32 31.94Zm0 0" />
      <path fill="#004482" d="m68.36 126.586 46.933-27.094c1.352-.781 2.582-2.129 3.473-3.672l-55.32-31.94L8.12 95.82c.89 1.543 2.121 2.89 3.473 3.672l46.933 27.094c2.703 1.562 7.13 1.562 9.832 0Zm0 0" />
      <path fill="#659ad2" d="M118.766 31.941c-.891-1.546-2.121-2.894-3.473-3.671L68.359 1.172c-2.703-1.563-7.129-1.563-9.832 0L11.594 28.27C8.89 29.828 6.68 33.66 6.68 36.78v54.196c0 1.562.55 3.3 1.441 4.843L63.445 63.88Zm0 0" />
      <path fill="#fff" d="M63.445 26.035c-20.867 0-37.843 16.977-37.843 37.844s16.976 37.844 37.843 37.844c13.465 0 26.024-7.247 32.77-18.91L79.84 73.335c-3.38 5.84-9.66 9.465-16.395 9.465-10.433 0-18.922-8.488-18.922-18.922 0-10.434 8.49-18.922 18.922-18.922 6.73 0 13.017 3.629 16.39 9.465l16.38-9.477c-6.75-11.664-19.305-18.91-32.77-18.91z" />
    </svg>
  );
}

function CPlusPlusIcon({ className }) {
  return (
    <svg viewBox="0 0 128 128" className={className} xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path fill="#00599c" d="M118.766 95.82c.89-1.543 1.441-3.28 1.441-4.843V36.78c0-1.558-.55-3.297-1.441-4.84l-55.32 31.94Zm0 0" />
      <path fill="#004482" d="m68.36 126.586 46.933-27.094c1.352-.781 2.582-2.129 3.473-3.672l-55.32-31.94L8.12 95.82c.89 1.543 2.121 2.89 3.473 3.672l46.933 27.094c2.703 1.562 7.13 1.562 9.832 0Zm0 0" />
      <path fill="#659ad2" d="M118.766 31.941c-.891-1.546-2.121-2.894-3.473-3.671L68.359 1.172c-2.703-1.563-7.129-1.563-9.832 0L11.594 28.27C8.89 29.828 6.68 33.66 6.68 36.78v54.196c0 1.562.55 3.3 1.441 4.843L63.445 63.88Zm0 0" />
      <path fill="#fff" d="M63.445 26.035c-20.867 0-37.843 16.977-37.843 37.844s16.976 37.844 37.843 37.844c13.465 0 26.024-7.247 32.77-18.91L79.84 73.335c-3.38 5.84-9.66 9.465-16.395 9.465-10.433 0-18.922-8.488-18.922-18.922 0-10.434 8.49-18.922 18.922-18.922 6.73 0 13.017 3.629 16.39 9.465l16.38-9.477c-6.75-11.664-19.305-18.91-32.77-18.91zM92.88 57.57v4.207h-4.207v4.203h4.207v4.207h4.203V65.98h4.203v-4.203h-4.203V57.57H92.88zm15.766 0v4.207h-4.204v4.203h4.204v4.207h4.207V65.98h4.203v-4.203h-4.203V57.57h-4.207z" />
    </svg>
  );
}

function CSharpIcon({ className }) {
  return (
    <svg viewBox="0 0 128 128" className={className} xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path fill="#9B4F96" d="M115.4 30.7L67.1 2.9c-.8-.5-1.9-.7-3.1-.7-1.2 0-2.3.3-3.1.7l-48 27.9c-1.7 1-2.9 3.5-2.9 5.4v55.7c0 1.1.2 2.4 1 3.5l106.8-62c-.6-1.2-1.5-2.1-2.4-2.7z" />
      <path fill="#68217A" d="M10.7 95.3c.5.8 1.2 1.5 1.9 1.9l48.2 27.9c.8.5 1.9.7 3.1.7 1.2 0 2.3-.3 3.1-.7l48-27.9c1.7-1 2.9-3.5 2.9-5.4V36.1c0-.9-.1-1.9-.6-2.8l-106.6 62z" />
      <path fill="#fff" d="M85.3 76.1C81.1 83.5 73.1 88.5 64 88.5c-13.5 0-24.5-11-24.5-24.5s11-24.5 24.5-24.5c9.1 0 17.1 5 21.3 12.5l13-7.5c-6.8-11.9-19.6-20-34.3-20-21.8 0-39.5 17.7-39.5 39.5s17.7 39.5 39.5 39.5c14.6 0 27.4-8 34.2-19.8l-12.9-7.6zM97 66.2l.9-4.3h-4.2v-4.7h5.1L100 51h4.9l-1.2 6.1h3.8l1.2-6.1h4.8l-1.2 6.1h2.4v4.7h-3.3l-.9 4.3h4.2v4.7h-5.1l-1.2 6h-4.9l1.2-6h-3.8l-1.2 6h-4.8l1.2-6h-2.4v-4.7H97zm4.8 0h3.8l.9-4.3h-3.8l-.9 4.3z" />
    </svg>
  );
}

const skillIconMap = {
  'JavaScript (ES6+)': { icon: SiJavascript, color: '#EAB308' },
  TypeScript: { icon: SiTypescript, color: '#3178C6' },
  HTML5: { icon: SiHtml5, color: '#E34F26' },
  CSS3: { icon: SiCss3, color: '#1572B6' },
  C: { icon: CIcon, isCustomSvg: true },
  'C++': { icon: CPlusPlusIcon, isCustomSvg: true },
  'C#': { icon: CSharpIcon, isCustomSvg: true },
  Python: { icon: SiPython, color: '#3776AB' },
  Go: { icon: SiGo, color: '#00ADD8' },
  Rust: { icon: SiRust, color: '#CE412B' },
  'React 19': { icon: SiReact, color: '#38BDF8' },
  'Next.js 16': { icon: SiNextdotjs, colorClass: 'text-[#181A20] dark:text-white' },
  'Tailwind CSS': { icon: SiTailwindcss, color: '#06B6D4' },
  Figma: { icon: SiFigma, color: '#F24E1E' },
  'Node.js': { icon: SiNodedotjs, color: '#5FA04E' },
  'Express.js': { icon: SiExpress, colorClass: 'text-[#181A20] dark:text-white' },
  NestJS: { icon: SiNestjs, color: '#E0234E' },
  'RESTful API': { icon: Network, colorClass: 'text-[#4F46E5] dark:text-[#818CF8]' },
  'JWT & OAuth': { icon: SiJsonwebtokens, colorClass: 'text-[#181A20] dark:text-white' },
  MongoDB: { icon: SiMongodb, color: '#47A248' },
  PostgreSQL: { icon: SiPostgresql, color: '#4169E1' },
  MySQL: { icon: SiMysql, color: '#4479A1' },
  'Prisma ORM': { icon: SiPrisma, colorClass: 'text-[#2D3748] dark:text-[#E2E8F0]' },
  Redis: { icon: SiRedis, color: '#DC382D' },
  Firebase: { icon: SiFirebase, color: '#F59E0B' },
  'Git & GitHub': { icon: SiGithub, colorClass: 'text-[#181717] dark:text-white' },
  Vercel: { icon: SiVercel, colorClass: 'text-[#181A20] dark:text-white' },
  Netlify: { icon: SiNetlify, color: '#00C7B7' },
  Postman: { icon: SiPostman, color: '#FF6C37' },
  Linux: { icon: SiLinux, color: '#EAB308' },
};

export default function Skills() {
  const totalTools = portfolioSkills.reduce((acc, cat) => acc + cat.items.length, 0);

  return (
    <section
      id="skills"
      className="pt-10 border-t border-[rgba(24,26,32,0.08)] dark:border-white/10 space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
        <div className="space-y-1">
          <motion.h2
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="text-2xl sm:text-[1.75rem] font-bold tracking-[-0.02em] text-[#181A20] dark:text-[#F3F4F6]"
          >
            Skills &amp; Technologies
          </motion.h2>
          <p className="text-sm text-[#5A606E] dark:text-[#A1A8B5]">
            Languages, frameworks, backend systems, databases, and cloud infrastructure.
          </p>
        </div>

        <span className="text-xs font-mono text-[#6E7482] dark:text-[#7C8393] tabular-nums shrink-0">
          {totalTools} Technologies
        </span>
      </div>

      {/* Architectural 1 + 2x2 Grid Matrix */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {portfolioSkills.map((category, idx) => {
          const isLead = idx === 0;

          return (
            <div
              key={category.category}
              className={`p-5 rounded-2xl bg-[#F1EFEA]/75 dark:bg-[#171A23] border border-[rgba(24,26,32,0.08)] dark:border-white/10 space-y-4 ${
                isLead ? 'md:col-span-2' : ''
              }`}
            >
              {/* Category Header */}
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 pb-3 border-b border-[rgba(24,26,32,0.07)] dark:border-white/10">
                <h3 className="text-sm sm:text-base font-bold text-[#181A20] dark:text-[#F3F4F6]">
                  {category.category}
                </h3>
                <span className="text-xs text-[#5A606E] dark:text-[#A1A8B5]">
                  {category.description}
                </span>
              </div>

              {/* Skills Chips */}
              <div className="flex flex-wrap gap-2">
                {category.items.map((skill) => {
                  const meta = skillIconMap[skill.name] || {
                    icon: Network,
                    colorClass: 'text-[#4F46E5] dark:text-[#818CF8]',
                  };
                  const Icon = meta.icon;
                  return (
                    <div
                      key={skill.name}
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#FAF9F6] dark:bg-[#0F1117] border border-[rgba(24,26,32,0.08)] dark:border-white/10 hover:border-[#4F46E5]/35 dark:hover:border-[#818CF8]/40 text-[#181A20] dark:text-[#F3F4F6] text-xs sm:text-[13px] font-medium transition-colors cursor-default"
                    >
                      <Icon
                        className={`w-4 h-4 shrink-0 ${meta.colorClass || ''}`}
                        style={meta.isCustomSvg || meta.colorClass ? undefined : { color: meta.color }}
                        aria-hidden="true"
                      />
                      <span>{skill.name}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
