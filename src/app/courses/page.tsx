import { createPageMetadata } from "@/lib/metadata";
export const metadata = createPageMetadata({ title: "Music Production Courses in Delhi | MCM Academy", description: "Compare practical music production, AI music production, and mixing and mastering courses at MCM Academy in Uttam Nagar, New Delhi. View current fees and course details.", path: "/courses" });
export const metadata = createPageMetadata({ title: "Music Production Courses in Delhi | MCM Academy", description: "Compare practical music production, AI music production, and mixing and mastering courses at MCM Academy in Uttam Nagar, New Delhi. View current fees and course details.", path: "/courses" });

import StructuredData from "@/components/global/StructuredData";
import { getPublicContent } from "@/lib/cms/server";
import { siteConfig } from "@/lib/site";

export default async function CoursesPage() {
  const content = await getPublicContent();
  const courses = content.courses.filter(course => course.active);
  return (
    <main className="container mx-auto px-6 pb-24 pt-32">
      <StructuredData data={courses.map(course => ({
        "@context": "https://schema.org", "@type": "Course", name: course.title,
        description: course.description, provider: { "@type": "Organization", name: "MCM Academy", sameAs: siteConfig.url },
        offers: { "@type": "Offer", priceCurrency: "INR", price: course.price, availability: "https://schema.org/InStock", url: `${siteConfig.url}/courses` }
      }))} />
      <header className="mx-auto mb-16 max-w-4xl text-center sm:mb-20" aria-labelledby="courses-page-title">
        <span className="mb-4 block font-head text-sm uppercase tracking-[0.2em] text-[#d4a857]">MCM Academy · Uttam Nagar, New Delhi</span>
        <h1 id="courses-page-title" className="mb-5 font-head text-5xl leading-[0.95] sm:text-6xl md:text-7xl">Music Production Courses <span className="text-[#d4a857]">in Delhi.</span></h1>
        <p className="mb-4 font-head text-2xl tracking-wide text-white/90 sm:text-3xl">Master Your Craft.</p>
        <p className="mx-auto max-w-2xl text-base leading-7 text-gray-400">Practical, guided training in music production, AI-assisted workflows, mixing and mastering. Compare the current course fees and choose the right learning path.</p>
      </header>
      <section aria-labelledby="course-fees-heading">
        <div className="mb-10 text-center">
          <span className="eyebrow mb-3 block">Transparent course fees</span>
          <h2 id="course-fees-heading" className="font-head text-4xl sm:text-5xl">Courses &amp; Pricing</h2>
          <p className="mt-3 text-sm text-gray-400">Choose a course. Discuss batch dates and availability with MCM Academy.</p>
        </div>
        {courses.length ? <div className="mx-auto grid max-w-6xl grid-cols-1 gap-7 lg:grid-cols-3">
          {courses.map(course => <article key={course.id} className={`relative flex h-full flex-col rounded-3xl border bg-[#15151c] p-8 ${course.popular ? "border-[#d4a857]" : "border-white/10"}`}>
            {course.popular && <span className="absolute -top-3 left-7 rounded-full bg-[#d4a857] px-4 py-1 text-[10px] font-bold uppercase tracking-widest text-black">Featured course</span>}
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-gray-400">{course.duration}</p>
            <h3 className="mb-4 font-head text-3xl">{course.title}</h3>
            <p className="mb-7 min-h-20 text-sm leading-6 text-gray-400">{course.description}</p>
            <p className="mb-7 font-head text-4xl text-[#d4a857]">₹{course.price.toLocaleString("en-IN")}</p>
            <ul className="mb-8 flex-grow space-y-3">{course.features.map((feature,index) => <li key={index} className="flex gap-3 text-sm text-gray-300"><span className="text-[#d4a857]">✓</span>{feature}</li>)}</ul>
            <a href={`${siteConfig.whatsapp}?text=${encodeURIComponent(`Hi! I am interested in the ${course.title} course at MCM Academy.`)}`} target="_blank" rel="noopener noreferrer" className={`w-full rounded-xl py-4 text-center text-sm font-bold uppercase tracking-widest transition-colors ${course.popular ? "bg-[#d4a857] text-black hover:bg-white" : "bg-white/5 text-white hover:bg-[#d4a857] hover:text-black"}`}>Enquire about course</a>
          </article>)}
        </div> : <p className="rounded-2xl border border-white/10 p-10 text-center text-gray-400">Course details are being updated. Contact MCM Academy for current availability.</p>}
        <p className="mx-auto mt-10 max-w-3xl text-center text-xs leading-6 text-gray-500">Fees are shown in INR. Confirm batch schedule, seat availability, included sessions, and payment terms before enrolling.</p>
      </section>
    </main>
  );
}
