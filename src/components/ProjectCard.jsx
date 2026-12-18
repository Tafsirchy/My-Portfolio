import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Github, ExternalLink, ArrowRight } from 'lucide-react';

export default function ProjectCard({ project }) {
  return (
    <article className="group flex flex-col justify-between h-full bg-[#F1EFEA]/80 dark:bg-[#171A23] border border-[rgba(24,26,32,0.09)] dark:border-white/10 hover:border-[#4F46E5]/40 dark:hover:border-[#818CF8]/40 rounded-2xl overflow-hidden transition-colors duration-200 p-5">
      <div>
        {/* Media Preview in full original color — outer stays fixed, inner image scales smoothly */}
        <Link
          href={`/projects/${project.slug}`}
          className="block relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#FAF9F6] dark:bg-[#0F1117] border border-[rgba(24,26,32,0.08)] dark:border-white/10 mb-4"
        >
          <Image
            src={project.images[0]}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, 420px"
            className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
          {project.featured && (
            <span className="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full bg-[#181A20]/85 dark:bg-[#0F1117]/90 backdrop-blur-sm border border-white/15 text-[#FAF9F6] text-[11px] font-medium">
              Featured
            </span>
          )}
        </Link>

        {/* Title & Description */}
        <div className="space-y-1.5 mb-4">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-lg font-bold tracking-[-0.015em] text-[#181A20] dark:text-[#F3F4F6] group-hover:text-[#4F46E5] dark:group-hover:text-[#818CF8] transition-colors cursor-pointer"
          >
            <span>{project.title}</span>
            <ArrowUpRight
              className="w-4 h-4 text-[#6E7482] dark:text-[#7C8393] group-hover:text-[#4F46E5] dark:group-hover:text-[#818CF8] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>

          <p className="text-sm text-[#5A606E] dark:text-[#A1A8B5] line-clamp-2 leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Technologies Badges */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.technologies.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-0.5 text-xs font-medium bg-[#FAF9F6] dark:bg-[#0F1117] text-[#181A20] dark:text-[#F3F4F6] rounded-md border border-[rgba(24,26,32,0.08)] dark:border-white/10"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 4 && (
            <span className="px-2 py-0.5 text-xs font-mono text-[#6E7482] dark:text-[#7C8393] tabular-nums">
              +{project.technologies.length - 4}
            </span>
          )}
        </div>
      </div>

      {/* Action Bar with Touch-Safe Targets */}
      <div className="flex items-center justify-between pt-3.5 border-t border-[rgba(24,26,32,0.08)] dark:border-white/10 text-sm font-medium">
        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-1.5 rounded-lg bg-[#4F46E5] hover:bg-[#4338CA] text-white text-xs font-semibold transition-colors cursor-pointer"
        >
          <span>Case Study</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>

        <div className="flex items-center gap-1.5">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Source code for ${project.title}`}
              className="inline-flex items-center justify-center min-w-[40px] min-h-[40px] rounded-lg text-[#5A606E] dark:text-[#A1A8B5] hover:text-[#181A20] dark:hover:text-white hover:bg-[#FAF9F6] dark:hover:bg-[#0F1117] transition-colors cursor-pointer"
            >
              <Github className="w-4 h-4" aria-hidden="true" />
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Live demo for ${project.title}`}
              className="inline-flex items-center justify-center min-w-[40px] min-h-[40px] rounded-lg text-[#5A606E] dark:text-[#A1A8B5] hover:text-[#C8563D] dark:hover:text-[#F59E0B] hover:bg-[#FAF9F6] dark:hover:bg-[#0F1117] transition-colors cursor-pointer"
            >
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
