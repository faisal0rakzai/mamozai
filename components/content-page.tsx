import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { findPage } from "@/content/pages";
import { InterestForm } from "@/components/interest-form";

const related: Record<string, string[]> = {
  about: ["region", "research", "worldwide"], region: ["map", "history", "research"], history: ["culture", "gallery", "research"], culture: ["history", "gallery", "research"], worldwide: ["join", "education", "development"], education: ["worldwide", "development", "join"], development: ["education", "research", "news"], research: ["history", "region", "gallery"], news: ["research", "worldwide", "contact"], gallery: ["history", "culture", "research"], join: ["worldwide", "education", "contact"], contact: ["research", "join", "about"],
};

export function ContentPageView({ slug }: { slug: string }) {
  const page = findPage(slug);
  if (!page) notFound();
  const relatedPages = (related[slug] ?? []).map((key) => findPage(key)).filter((item) => item !== undefined);

  return (
    <main id="main-content">
      <header className="page-hero"><div className="page-hero-inner"><div className="eyebrow">{page.eyebrow}</div><h1>{page.navTitle}</h1><p className="lead">{page.lead}</p><span className="status-pill">{page.status}</span></div></header>
      <div className="content-layout">
        <div className="content-main">
          {page.sections.map((section) => <section key={section.heading}><h2>{section.heading}</h2><p>{section.body}</p></section>)}
          {slug === "join" && <InterestForm mode="participation" />}
          {slug === "contact" && <InterestForm mode="contact" />}
          <div className="page-actions"><Link className="button button-dark" href="/research/">Read the documentation approach <ArrowRight size={16} aria-hidden="true" /></Link></div>
        </div>
        <aside className="page-aside" aria-label="Related Mamozai pages"><h2>Continue exploring</h2><p>Related sections in the Mamozai platform.</p>{relatedPages.map((item) => <Link key={item.slug} href={`/${item.slug}/`}>{item.navTitle} <ArrowRight size={13} aria-hidden="true" /></Link>)}</aside>
      </div>
    </main>
  );
}
