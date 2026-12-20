import { createPageMetadata } from "@/lib/metadata";
export const metadata = createPageMetadata({ title: "Recording & Music Advice for Rappers | MCM Journal", description: "Guides for rappers on vocal recording, performance, song preparation, studio sessions and finishing release-ready music.", path: "/blogs/rappers" });
export const metadata = createPageMetadata({ title: "Recording & Music Advice for Rappers | MCM Journal", description: "Guides for rappers on vocal recording, performance, song preparation, studio sessions and finishing release-ready music.", path: "/blogs/rappers" });
import BlogCategory from "@/components/blog/BlogCategory";
export const revalidate = 60;
export default function CategoryPage() { return <BlogCategory category="rappers" />; }
