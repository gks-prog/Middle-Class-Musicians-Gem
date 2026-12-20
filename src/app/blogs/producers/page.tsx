import { createPageMetadata } from "@/lib/metadata";
export const metadata = createPageMetadata({ title: "Music Production Advice for Producers | MCM Journal", description: "Practical guides for music producers covering arrangement, sound selection, recording, mixing, mastering and creative workflows.", path: "/blogs/producers" });
export const metadata = createPageMetadata({ title: "Music Production Advice for Producers | MCM Journal", description: "Practical guides for music producers covering arrangement, sound selection, recording, mixing, mastering and creative workflows.", path: "/blogs/producers" });
import BlogCategory from "@/components/blog/BlogCategory";
export const revalidate = 60;
export default function CategoryPage() { return <BlogCategory category="producers" />; }
