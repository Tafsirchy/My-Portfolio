import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Experience from '@/components/Experience';
import Education from '@/components/Education';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import Dock from '@/components/Dock';
import { personalInfo } from '@/data/portfolio';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#FAF9F6] dark:bg-[#0F1117] text-[#181A20] dark:text-[#F3F4F6] font-sans transition-colors duration-200">
      <main
        id="main-content"
        className="max-w-4xl mx-auto px-4 sm:px-8 lg:px-12 py-8 sm:py-20 space-y-16 sm:space-y-20"
      >
        <Hero />
        <About />
        <Experience />
        <Education />
        <Skills />
        <Projects />

        {/* Closing Contact Invitation */}
        <section
          id="contact"
          className="pt-12 pb-28 sm:pb-32 border-t border-[rgba(24,26,32,0.08)] dark:border-white/10 text-center flex flex-col items-center justify-center space-y-4"
        >
          <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-2xl overflow-hidden shadow-sm border border-[rgba(24,26,32,0.12)] dark:border-white/15 bg-[#08172B] transition-transform duration-200 hover:scale-105 shrink-0">
            <Image
              src="/assets/Mine.Logo.jpeg"
              alt="Tafsir Chowdhury Logo"
              fill
              sizes="64px"
              className="object-cover"
            />
          </div>

          <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.025em] text-[#181A20] dark:text-[#F3F4F6]">
            Get in Touch
          </h2>

          <p className="text-base sm:text-lg text-[#5A606E] dark:text-[#A1A8B5] max-w-lg leading-relaxed">
            You can email me at{' '}
            <a
              href={`mailto:${personalInfo.email}`}
              className="text-[#4F46E5] dark:text-[#818CF8] font-medium hover:underline underline-offset-4 transition-colors"
            >
              {personalInfo.email}
            </a>{' '}
            and I&apos;ll respond promptly.
          </p>

          <div className="pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-[#F1EFEA] dark:bg-[#171A23] hover:bg-[#E8E5DD] dark:hover:bg-[#232836] border border-[rgba(24,26,32,0.09)] dark:border-white/10 text-sm font-semibold text-[#181A20] dark:text-[#F3F4F6] transition-colors cursor-pointer"
            >
              <span>Open Contact Form &amp; Socials</span>
              <ArrowRight className="w-4 h-4 text-[#4F46E5] dark:text-[#818CF8]" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>

      {/* Floating Bottom Dock Navigation */}
      <Dock />
    </div>
  );
}
