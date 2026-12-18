import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft } from 'lucide-react';
import DedicatedContact from '@/components/DedicatedContact';
import Dock from '@/components/Dock';

export const metadata = {
  title: 'Contact & Connect',
  description:
    'Get in touch with Tafsir Chowdhury — Full-Stack Web Developer & Founder of BOONEC. Available for full-stack projects, SaaS development, contracts, and collaborations.',
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    title: 'Contact & Connect | Tafsir Chowdhury',
    description:
      'Reach out directly via Email, WhatsApp, or message for engineering collaborations and opportunities.',
    url: '/contact',
  },
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#FAF9F6] dark:bg-[#0F1117] text-[#181A20] dark:text-[#F3F4F6] font-sans transition-colors duration-200">
      <main
        id="main-content"
        className="max-w-4xl mx-auto px-4 sm:px-8 lg:px-12 py-8 sm:py-20 space-y-8 sm:space-y-10"
      >
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 min-h-[40px] text-sm font-semibold text-[#4F46E5] dark:text-[#818CF8] hover:text-[#4338CA] dark:hover:text-[#A5B4FC] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>

          <Link
            href="/"
            aria-label="Tafsir Chowdhury — Home"
            className="relative w-9 h-9 rounded-xl overflow-hidden border border-[rgba(24,26,32,0.12)] dark:border-white/15 bg-[#08172B] shadow-xs transition-transform duration-200 hover:scale-105 shrink-0 cursor-pointer"
          >
            <Image
              src="/assets/Me.Logo.jpeg"
              alt="Tafsir Chowdhury Logo"
              fill
              sizes="36px"
              className="object-cover"
            />
          </Link>
        </div>

        {/* Heading */}
        <header className="space-y-2">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#181A20] dark:text-[#F3F4F6]">
            Get in Touch
          </h1>
          <p className="text-base text-[#5A606E] dark:text-[#A1A8B5] max-w-[65ch] leading-relaxed">
            Whether you have an upcoming product, a contract opportunity, or want to collaborate, reach out through any direct channel below.
          </p>
        </header>

        {/* Dedicated Channels & Form */}
        <DedicatedContact />

        {/* Minimal Footer */}
        <footer className="pt-10 pb-24 border-t border-[rgba(24,26,32,0.08)] dark:border-white/10 text-center text-sm text-[#5A606E] dark:text-[#A1A8B5]">
          <p>© {new Date().getFullYear()} Tafsir Chowdhury. All rights reserved.</p>
        </footer>
      </main>

      {/* Floating Bottom Dock */}
      <Dock />
    </div>
  );
}
