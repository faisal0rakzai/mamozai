import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = { title: "Page not found", description: "This Mamozai page could not be found. Return to the home page or explore the public directory.", robots: { index: false, follow: false } };

export default function NotFound() {
  return <main id="main-content"><section className="page-hero"><div className="page-hero-inner"><div className="eyebrow">404 · Page not found</div><h1>This page is not in the record.</h1><p className="lead">The address may have changed, or the page may not exist. Use the public directory to continue exploring Mamozai.</p><div className="page-actions"><Link className="button button-gold" href="/">Return home <ArrowRight size={16} aria-hidden="true" /></Link><Link className="button button-outline" href="/research/">Explore documentation</Link></div></div></section></main>;
}
