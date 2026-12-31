import { notFound } from 'next/navigation';
import { getAllProjects, getProjectBySlug, getTechnicalSpecBySlug } from '@/data/projects';
import ProjectPageShell from '@/components/project/ProjectPageShell';
import TechnicalSpecView from '@/components/project/TechnicalSpecView';

export async function generateStaticParams() {
  return getAllProjects().map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  const spec = getTechnicalSpecBySlug(slug);

  if (!project || !spec) {
    return { title: 'Technical Spec Not Found' };
  }

  const title = `${project.title} — Technical Specification`;
  const description = spec.summary.slice(0, 160);

  return {
    title,
    description,
    alternates: {
      canonical: `/projects/${project.slug}/spec`,
    },
    openGraph: {
      title: `${project.title} — Technical Spec & Architecture`,
      description: spec.summary,
      url: `/projects/${project.slug}/spec`,
      type: 'article',
      images: [
        {
          url: project.images[0] || '/assets/HeroProfile.png',
          width: 1200,
          height: 630,
          alt: `${project.title} Technical Specification`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${project.title} — Technical Spec | Tafsir Chowdhury`,
      description,
      images: [project.images[0] || '/assets/HeroProfile.png'],
    },
  };
}

export default async function ProjectTechnicalSpecPage({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  const spec = getTechnicalSpecBySlug(slug);

  if (!project || !spec) {
    notFound();
  }

  const allProjects = getAllProjects();
  const currentIndex = allProjects.findIndex((p) => p.slug === slug);
  const prevProject = currentIndex > 0 ? allProjects[currentIndex - 1] : null;
  const nextProject = currentIndex < allProjects.length - 1 ? allProjects[currentIndex + 1] : null;

  const specSchema = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: `${project.title} — Technical Specification`,
    description: spec.summary,
    author: {
      '@type': 'Person',
      name: 'Tafsir Chowdhury',
      url: 'https://tafsirchy.vercel.app',
    },
    url: `https://tafsirchy.vercel.app/projects/${project.slug}/spec`,
    keywords: project.technologies.join(', '),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(specSchema) }}
      />
      <ProjectPageShell
        project={project}
        currentIndex={currentIndex}
        prevProject={prevProject}
        nextProject={nextProject}
        activeTab="spec"
      >
        <TechnicalSpecView spec={spec} />
      </ProjectPageShell>
    </>
  );
}
