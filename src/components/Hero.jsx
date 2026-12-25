'use client';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, FileText, MapPin, Layers } from 'lucide-react';
import { personalInfo, projects } from '@/data/portfolio';

const EXPO_EASE = [0.16, 1, 0.3, 1];

export default function Hero() {
  return (
    <section id="home" className="pt-2 sm:pt-4 pb-2 space-y-6 sm:space-y-7">
      {/* Top Row: Greeting & Role on Left, Portrait Frame on Right (Side-by-Side on all screens) */}
      <div className="flex items-center justify-between gap-5 sm:gap-10">
        {/* Left Column: Availability, Display Headline, Role Hierarchy */}
        <div className="flex-1 min-w-0 space-y-3 sm:space-y-4">
          {/* Status Indicator */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: EXPO_EASE }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F1EFEA] dark:bg-[#171A23] border border-[rgba(24,26,32,0.09)] dark:border-white/10 text-xs font-medium"
          >
            <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="text-[#5A606E] dark:text-[#A1A8B5] truncate text-[11px] sm:text-xs">
              Available for new opportunities
            </span>
          </motion.div>

          {/* Editorial Display Heading */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.04, ease: EXPO_EASE }}
          >
            <h1 className="text-[2rem] sm:text-5xl lg:text-[3.5rem] font-bold tracking-[-0.035em] text-[#181A20] dark:text-[#F3F4F6] leading-[1.08]">
              Hi, I&apos;m{' '}
              <span className="text-[#0F766E] dark:text-[#2DD4BF]">Tafsir</span>.
            </h1>
          </motion.div>

          {/* Role Hierarchy: Stacked on mobile/sm, inline on lg+ per user spec */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: EXPO_EASE }}
            className="flex flex-col lg:flex-row lg:items-center gap-1.5 lg:gap-2.5 text-base sm:text-lg font-medium text-[#181A20] dark:text-[#F3F4F6]"
          >
            <span>Full-Stack Web Developer</span>
            <span className="hidden lg:inline text-[#5A606E]/40 dark:text-white/25" aria-hidden="true">
              /
            </span>
            <div>
              <span className="inline-flex items-center font-semibold text-[#C8563D] dark:text-[#F59E0B] bg-[#E06D53]/10 dark:bg-[#F59E0B]/15 px-2.5 py-0.5 rounded-md border border-[#E06D53]/25 dark:border-[#F59E0B]/30 text-xs sm:text-sm">
                Founder of BOONEC
              </span>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Clean Hairline-Framed Portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, ease: EXPO_EASE }}
          className="relative shrink-0 self-center"
        >
          <div className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-full overflow-hidden ring-1 ring-[rgba(24,26,32,0.14)] dark:ring-white/15 ring-offset-4 ring-offset-[#FAF9F6] dark:ring-offset-[#0F1117] bg-[#F1EFEA] dark:bg-[#171A23] shadow-[0_14px_34px_-10px_rgba(24,26,32,0.18)] dark:shadow-[0_14px_34px_-10px_rgba(0,0,0,0.65)]">
            <Image
              src="/assets/HeroAvatar.png"
              alt={personalInfo.name}
              fill
              sizes="(max-width: 640px) 224px, 288px"
              quality={95}
              priority
              className="object-cover object-top"
            />
          </div>
        </motion.div>
      </div>

      {/* Thesis Narrative */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.12, ease: EXPO_EASE }}
        className="text-base sm:text-[17px] text-[#5A606E] dark:text-[#A1A8B5] leading-relaxed max-w-[65ch]"
      >
        Passionate about building scalable web applications, thoughtful digital products, and high-performance user experiences with modern full-stack architectures.
      </motion.p>

      {/* Primary Action Path & Architectural Metadata Strip */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.16, ease: EXPO_EASE }}
        className="space-y-5"
      >
        <div className="flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-[#0F766E] hover:bg-[#115E59] text-white text-sm font-semibold shadow-sm shadow-[#0F766E]/20 transition-colors cursor-pointer"
          >
            <span>Explore Selected Work</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>

          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl bg-[#F1EFEA] dark:bg-[#171A23] hover:bg-[#E8E5DD] dark:hover:bg-[#232836] border border-[rgba(24,26,32,0.09)] dark:border-white/10 text-[#181A20] dark:text-[#F3F4F6] text-sm font-semibold transition-colors cursor-pointer"
          >
            <span>Start a Conversation</span>
            <ArrowUpRight className="w-4 h-4 text-[#5A606E] dark:text-[#A1A8B5]" aria-hidden="true" />
          </Link>

          <a
            href={personalInfo.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 py-2 text-sm font-medium text-[#5A606E] dark:text-[#A1A8B5] hover:text-[#181A20] dark:hover:text-white transition-colors cursor-pointer"
          >
            <FileText className="w-4 h-4" aria-hidden="true" />
            <span>Resume</span>
          </a>
        </div>

        {/* Concise Spec Strip */}
        <div className="pt-4 border-t border-[rgba(24,26,32,0.08)] dark:border-white/10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono text-[#5A606E] dark:text-[#A1A8B5] tabular-nums">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#E06D53] dark:text-[#F59E0B]" aria-hidden="true" />
            {personalInfo.location} (UTC+6)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
            {projects.length} Production Case Studies
          </span>
        </div>
      </motion.div>
    </section>
  );
}
