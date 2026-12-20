import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getPublicContent } from "@/lib/cms/server";
import { absoluteUrl, siteConfig } from "@/lib/site";
import StructuredData from "@/components/global/StructuredData";
import BreadcrumbStructuredData from "@/components/global/BreadcrumbStructuredData";

type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = (await getPublicContent()).landingPages.find(item => item.slug === slug && item.published);
  if (!page) return {};
  return { title: page.title, description: page.description, alternates: { canonical: `/${page.slug}` }, openGraph: { title: page.title, description: page.description, url: `${siteConfig.url}/${page.slug}` } };
}
export default async function ManagedLandingPage({ params }: Props) {
  const { slug } = await params;
  const page = (await getPublicContent()).landingPages.find(item => item.slug === slug && item.published);
  if (!page) notFound();
  return <main className="container mx-auto max-w-5xl px-6 pb-24 pt-36">
    <BreadcrumbStructuredData items={[{ name: "Home", url: absoluteUrl("/") }, { name: page.title, url: absoluteUrl("/" + page.slug) }]} />
    <StructuredData data={{ "@context": "https://schema.org", "@type": "WebPage", name: page.title, description: page.description, url: absoluteUrl("/" + page.slug), isPartOf: { "@id": absoluteUrl("/#website") }, about: { "@id": absoluteUrl("/#studio") }, inLanguage: "en-IN" }} />
    <header className="mb-16 max-w-3xl">
      <span className="eyebrow mb-5 block">Middle Class Musicians · New Delhi</span>
      <h1 className="font-head text-5xl leading-tight sm:text-7xl">{page.heading}</h1>
      <p className="mt-7 text-lg leading-8 text-gray-300">{page.intro}</p>
      <a href={siteConfig.whatsapp} target="_blank" rel="noopener noreferrer" className="button-primary mt-8 inline-flex">Enquire on WhatsApp ↗</a>
    </header>
    <div className="space-y-12">{page.sections.map((section,index) => <section key={index} className="border-t border-white/10 pt-9">
      <h2 className="mb-5 font-head text-3xl sm:text-4xl">{section.heading}</h2>
      <div className="max-w-3xl whitespace-pre-line text-base leading-8 text-gray-400">{section.body}</div>
    </section>)}</div>
  </main>;
}
