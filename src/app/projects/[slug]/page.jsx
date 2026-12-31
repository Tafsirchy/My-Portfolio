import { notFound } from 'next/navigation';
import { getAllProjects, getProjectBySlug } from '@/data/projects';
import ProjectPageShell from '@/components/project/ProjectPageShell';
import CaseStudyView from '@/components/project/CaseStudyView';

export async function generateStaticParams() {
  return getAllProjects().map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: 'Project Not Found' };
  }

  const title = `${project.title} — Case Study & Architecture`;
  const description = project.description.slice(0, 160);

  return {
    title,
    description,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} — Case Study by Tafsir Chowdhury`,
      description: project.description,
      url: `/projects/${project.slug}`,
      type: 'article',
      images: [
        {
          url: project.images[0] || '/assets/HeroProfile.png',
          width: 1200,
          height: 630,
          alt: project.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${project.title} — Case Study | Tafsir Chowdhury`,
      description,
      images: [project.images[0] || '/assets/HeroProfile.png'],
    },
  };
}

export default async function ProjectCaseStudyPage({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const allProjects = getAllProjects();
  const currentIndex = allProjects.findIndex((p) => p.slug === slug);
  const prevProject = currentIndex > 0 ? allProjects[currentIndex - 1] : null;
  const nextProject = currentIndex < allProjects.length - 1 ? allProjects[currentIndex + 1] : null;

  const projectSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: project.title,
    description: project.description,
    applicationCategory: 'WebApplication',
    operatingSystem: 'All',
    author: {
      '@type': 'Person',
      name: 'Tafsir Chowdhury',
      url: 'https://tafsirchy.vercel.app',
    },
    url: project.liveUrl || `https://tafsirchy.vercel.app/projects/${project.slug}`,
    keywords: project.technologies.join(', '),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectSchema) }}
      />
      <ProjectPageShell
        project={project}
        currentIndex={currentIndex}
        prevProject={prevProject}
        nextProject={nextProject}
        activeTab="case-study"
      >
        <CaseStudyView project={project} />
      </ProjectPageShell>
    </>
  );
}
