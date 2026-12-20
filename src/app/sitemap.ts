import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";
import { getPublicContent } from "@/lib/cms/server";
export const revalidate = 60;
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const content = await getPublicContent();
  const routes = ["/", "/studio", "/services", "/courses", ...(content.sections.portfolio ? ["/portfolio"] : []), ...(content.sections.blogs ? ["/blogs", "/blogs/rappers", "/blogs/producers"] : [])];
  const reservedRoutes = new Set(routes);
  const publishedLandingPages = content.landingPages.filter(page => page.published && page.slug && !reservedRoutes.has(`/${page.slug}`));
  const blogRoutes = content.sections.blogs ? content.blogs.filter(article => article.slug).map(article => `/blogs/${article.slug}`) : [];
  const uniqueRoutes = Array.from(new Set([...routes, ...blogRoutes, ...publishedLandingPages.map(page => `/${page.slug}`)]));
  return [
    ...uniqueRoutes.map(route => ({ url: absoluteUrl(route), changeFrequency: "weekly" as const, priority: route === "/" ? 1 : 0.7 })),
  ];
}
