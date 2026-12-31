import type { MetadataRoute } from 'next';
import { getAllProperties } from '@/src/data/properties';

const SITE_URL = 'https://www.prajhagroup.com';
const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || 'https://api.prajhagroup.com/api';

interface BlogSlugItem {
  slug?: string;
  updatedAt?: string;
  publishedAt?: string;
}

async function fetchPublishedBlogUrls(): Promise<MetadataRoute.Sitemap> {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);
    const res = await fetch(`${API_BASE_URL}/blogs?status=publish`, {
      next: { revalidate: 3600 },
      signal: controller.signal,
    });
    clearTimeout(timeout);

    if (!res.ok) return [];
    const payload = await res.json();
    const items: BlogSlugItem[] = Array.isArray(payload.data)
      ? payload.data
      : Array.isArray(payload.blogs)
        ? payload.blogs
        : [];

    return items
      .filter((item): item is BlogSlugItem & { slug: string } =>
        Boolean(item.slug)
      )
      .map((item) => ({
        url: `${SITE_URL}/blogs/${item.slug}/`,
        lastModified: item.updatedAt || item.publishedAt || new Date(),
        changeFrequency: 'weekly' as const,
        priority: 0.7,
      }));
  } catch {
    return [];
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${SITE_URL}/about-us/`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/constructions/`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/developers/`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/properties/`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/landowners/`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/associate-directors/`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/investors/`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/careers/`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/blogs/`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/contact-us/`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/property-management/`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/villa-in-sriperumbudur/`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/privacy-policy/`,
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/terms-and-conditions/`,
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];

  const propertyRoutes: MetadataRoute.Sitemap = getAllProperties().map(
    (property) => ({
      url: `${SITE_URL}/properties/${property.slug}/`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.85,
    })
  );

  const blogRoutes = await fetchPublishedBlogUrls();

  return [...staticRoutes, ...propertyRoutes, ...blogRoutes];
}
