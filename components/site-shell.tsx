import Image from "next/image";
import Link from "next/link";
import { pages } from "@/content/pages";

const keyLinks = pages.filter((page) => ["region", "history", "worldwide", "education", "research", "news", "gallery", "join"].includes(page.slug));
const allRoutes = [{ href: "/", label: "Home" }, ...pages.map((page) => ({ href: `/${page.slug}/`, label: page.navTitle }))];

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <header className="site-header">
        <div className="header-inner">
          <Link className="brand" href="/" aria-label="Mamozai home">
            <Image className="brand-logo" src="/mamozai-logo-final.svg" alt="" width={280} height={66} />
          </Link>
          <nav className="primary-nav" aria-label="Main navigation">
            <Link href="/region/">Explore</Link>
            <Link href="/history/">Heritage</Link>
            <Link href="/map/">Map</Link>
            <Link href="/worldwide/">Worldwide</Link>
            <details className="nav-explore">
              <summary>Discover more</summary>
              <div className="nav-drawer">{pages.map((page) => <Link key={page.slug} href={`/${page.slug}/`}>{page.navTitle}</Link>)}</div>
            </details>
            <Link className="header-cta" href="/join/">Join</Link>
          </nav>
          <details className="mobile-nav">
            <summary aria-label="Open site navigation">Menu</summary>
            <nav className="mobile-nav-panel" aria-label="Mobile navigation">
              {allRoutes.map((route) => <Link key={route.href} href={route.href}>{route.label}</Link>)}
            </nav>
          </details>
        </div>
      </header>
      {children}
      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-top">
            <div>
              <Link className="brand" href="/" aria-label="Mamozai home">
                <Image className="brand-logo" src="/mamozai-logo-final.svg" alt="" width={280} height={66} />
              </Link>
              <p>Preserving our heritage, connecting our people, documenting our homeland, and building opportunities for future generations.</p>
              <p>Community records are labeled by source and status. Public contributions will follow a review and consent process.</p>
            </div>
            <div className="footer-links">
              <h2>Explore Mamozai</h2>
              <div className="route-directory">{keyLinks.map((page) => <Link key={page.slug} href={`/${page.slug}/`}>{page.navTitle}</Link>)}</div>
            </div>
            <div className="footer-links">
              <h2>More</h2>
              <Link href="/about/">About Mamozai</Link>
              <Link href="/culture/">Culture and Traditions</Link>
              <Link href="/development/">Community Development</Link>
              <Link href="/contact/">Contact</Link>
              <p>Official contact and social links will appear here when confirmed by the platform owner.</p>
            </div>
          </div>
          <div className="footer-bottom"><span>© {new Date().getFullYear()} Mamozai. Community-led documentation.</span><span>Editorial content: English · Urdu and Pashto review planned</span></div>
        </div>
      </footer>
    </>
  );
}
