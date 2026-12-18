import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, FolderGit2 } from 'lucide-react';
import Dock from '@/components/Dock';

export const metadata = {
  title: '404 — Page Not Found',
  description: 'The requested page could not be found.',
};

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#FAF9F6] dark:bg-[#0F1117] text-[#181A20] dark:text-[#F3F4F6] font-sans transition-colors duration-200 flex flex-col">
      <main
        id="main-content"
        className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-8 lg:px-12 py-16 pb-32 flex flex-col items-center justify-center text-center space-y-6"
      >
        <Link
          href="/"
          aria-label="Tafsir Chowdhury — Home"
          className="relative w-12 h-12 rounded-2xl overflow-hidden border border-[rgba(24,26,32,0.12)] dark:border-white/15 bg-[#08172B] shadow-sm transition-transform duration-200 hover:scale-105 cursor-pointer"
        >
          <Image
            src="/assets/Me.Logo.jpeg"
            alt="Tafsir Chowdhury Logo"
            fill
            sizes="48px"
            className="object-cover"
          />
        </Link>

        <span className="inline-flex items-center px-3 py-1 rounded-md bg-[#F1EFEA] dark:bg-[#171A23] border border-[rgba(24,26,32,0.08)] dark:border-white/10 text-xs font-mono uppercase tracking-[0.18em] text-[#C8563D] dark:text-[#F59E0B]">
          Error 404
        </span>

        <h1 className="text-4xl sm:text-6xl font-bold tracking-[-0.03em] text-[#181A20] dark:text-[#F3F4F6]">
          Page Not Found
        </h1>

        <p className="text-sm sm:text-base text-[#5A606E] dark:text-[#A1A8B5] max-w-md mx-auto leading-relaxed">
          The page you are looking for doesn&apos;t exist or has been moved. Explore my case studies or return to the homepage.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] text-white text-sm font-semibold shadow-sm shadow-[#4F46E5]/20 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Return Home</span>
          </Link>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-[#F1EFEA] dark:bg-[#171A23] hover:bg-[#E8E5DD] dark:hover:bg-[#232836] border border-[rgba(24,26,32,0.09)] dark:border-white/10 text-[#181A20] dark:text-[#F3F4F6] text-sm font-semibold transition-colors cursor-pointer"
          >
            <FolderGit2 className="w-4 h-4 text-[#4F46E5] dark:text-[#818CF8]" aria-hidden="true" />
            <span>View All Projects</span>
          </Link>
        </div>
      </main>

      <Dock />
    </div>
  );
}
