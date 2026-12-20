import PortfolioContent from "@/components/portfolio/PortfolioContent";
import { createPageMetadata } from "@/lib/metadata";
import { getPublicContent } from "@/lib/cms/server";
import { absoluteUrl } from "@/lib/site";
import BreadcrumbStructuredData from "@/components/global/BreadcrumbStructuredData";

export const metadata = createPageMetadata({
  title: "Music Production & Recording Portfolio | Middle Class Musicians",
  description: "Explore selected music production and studio work from Middle Class Musicians, including audio and visual projects.",
  path: "/portfolio",
});

export const revalidate = 60;
export default async function PortfolioPage() {
  const content = await getPublicContent();
  if (!content.sections.portfolio) return <div className="container mx-auto min-h-screen px-6 py-36"><BreadcrumbStructuredData items={[{ name: "Home", url: absoluteUrl("/") }, { name: "Portfolio", url: absoluteUrl("/portfolio") }]} /><h1 className="font-head text-5xl">Portfolio</h1><p className="mt-6 text-gray-400">New work will be shared here.</p></div>;
  return <><BreadcrumbStructuredData items={[{ name: "Home", url: absoluteUrl("/") }, { name: "Portfolio", url: absoluteUrl("/portfolio") }]} /><PortfolioContent songs={content.songs} /></>;
}
