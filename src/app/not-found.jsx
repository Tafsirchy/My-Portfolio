import Link from 'next/link';
import { ArrowLeft, FolderGit2 } from 'lucide-react';
import Dock from '@/components/Dock';

export const metadata = {
  title: '404 — Page Not Found',
  description: 'The requested page could not be found.',
};

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#FAF9F6] dark:bg-[#0F1117] text-[#181A20] dark:text-[#F3F4F6] font-sans selection:bg-[#4F46E5] selection:text-white transition-colors duration-200 flex flex-col">
      <main
        id="main-content"
        className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-8 lg:px-12 py-16 pb-32 flex flex-col items-center justify-center text-center space-y-6"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F1EFEA] dark:bg-[#181B24] border border-[rgba(24,26,32,0.07)] dark:border-white/10 text-xs font-bold uppercase tracking-[0.2em] text-[#E06D53] dark:text-[#F59E0B] shadow-xs">
          <span className="w-2 h-2 rounded-full bg-[#E06D53] dark:bg-[#F59E0B]" />
          Error 404
        </div>

        <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-[#181A20] dark:text-[#F3F4F6]">
          Page Not Found
        </h1>

        <p className="text-sm sm:text-base text-[#5A606E] dark:text-[#9CA3AF] max-w-md mx-auto leading-relaxed">
          The page you are looking for doesn&apos;t exist or has been moved. Explore my case studies or return to the homepage.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] text-white text-sm font-bold shadow-md shadow-[#4F46E5]/20 transition-all hover:scale-105"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return Home</span>
          </Link>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#F1EFEA] dark:bg-[#181B24] hover:bg-[#E8E5DD] dark:hover:bg-[#222632] border border-[rgba(24,26,32,0.08)] dark:border-white/10 text-[#181A20] dark:text-[#F3F4F6] text-sm font-semibold transition-colors shadow-xs"
          >
            <FolderGit2 className="w-4 h-4 text-[#4F46E5] dark:text-[#818CF8]" />
            <span>View All Projects</span>
          </Link>
        </div>
      </main>

      <Dock />
    </div>
  );
}
