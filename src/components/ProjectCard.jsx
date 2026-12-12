import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Github, ExternalLink, ArrowRight, Sparkles } from 'lucide-react';

export default function ProjectCard({ project }) {
  return (
    <div className="group flex flex-col justify-between h-full bg-[#F1EFEA] dark:bg-[#181B24] border border-[rgba(24,26,32,0.07)] dark:border-white/10 hover:border-[#4F46E5]/40 dark:hover:border-[#6366F1]/40 rounded-2xl overflow-hidden transition-all duration-300 p-5 shadow-xs hover:shadow-lg hover:shadow-[#181A20]/5 dark:hover:shadow-black/30">
      <div>
        {/* Media Preview in full original color */}
        <Link
          href={`/projects/${project.slug}`}
          className="block relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#FAF9F6] dark:bg-[#0F1117] border border-[rgba(24,26,32,0.07)] dark:border-white/10 mb-4 shadow-inner"
        >
          <Image
            src={project.images[0]}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, 420px"
            className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
          />
          {project.featured && (
            <div className="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full bg-[#E06D53] dark:bg-[#F59E0B] text-white text-[11px] font-bold shadow-md flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> Featured
            </div>
          )}
        </Link>

        {/* Title & Description */}
        <div className="space-y-2 mb-4">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-lg font-bold text-[#181A20] dark:text-[#F3F4F6] group-hover:text-[#4F46E5] dark:group-hover:text-[#6366F1] transition-colors"
          >
            <span>{project.title}</span>
            <ArrowUpRight className="w-4 h-4 text-[#5A606E] dark:text-[#9CA3AF] group-hover:text-[#4F46E5] dark:group-hover:text-[#6366F1] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>

          <p className="text-sm text-[#5A606E] dark:text-[#9CA3AF] line-clamp-2 leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Technologies Badges in Warm Alabaster */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.technologies.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-0.5 text-xs font-semibold bg-[#FAF9F6] dark:bg-[#0F1117] text-[#181A20] dark:text-[#F3F4F6] rounded-md border border-[rgba(24,26,32,0.07)] dark:border-white/10 shadow-xs"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 4 && (
            <span className="px-2.5 py-0.5 text-xs font-medium text-[#5A606E] dark:text-[#9CA3AF]">
              +{project.technologies.length - 4}
            </span>
          )}
        </div>
      </div>

      {/* Action Bar */}
      <div className="flex items-center justify-between pt-3.5 border-t border-[rgba(24,26,32,0.07)] dark:border-white/10 text-sm font-medium">
        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#4F46E5] hover:bg-[#4338CA] text-white text-xs font-bold transition-all shadow-xs hover:shadow"
        >
          <span>Case Study</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>

        <div className="flex items-center gap-2">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Source code for ${project.title}`}
              className="p-2 rounded-lg text-[#5A606E] dark:text-[#9CA3AF] hover:text-[#181A20] dark:hover:text-white hover:bg-[#FAF9F6] dark:hover:bg-[#0F1117] transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Live demo for ${project.title}`}
              className="p-2 rounded-lg text-[#5A606E] dark:text-[#9CA3AF] hover:text-[#E06D53] dark:hover:text-[#F59E0B] hover:bg-[#FAF9F6] dark:hover:bg-[#0F1117] transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
