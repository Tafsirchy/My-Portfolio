import { getAllProjects } from '@/data/projects';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://tafsirchy.vercel.app';

export default async function sitemap() {
  const projects = getAllProjects();
  const now = new Date().toISOString();

  const projectUrls = projects.flatMap((project) => [
    {
      url: `${siteUrl}/projects/${project.slug}`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${siteUrl}/projects/${project.slug}/spec`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.75,
    },
  ]);

  return [
    {
      url: `${siteUrl}/`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${siteUrl}/projects`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${siteUrl}/contact`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    ...projectUrls,
  ];
}
