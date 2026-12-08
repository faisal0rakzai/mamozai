import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowRight } from "lucide-react";

const features = [
  { number: "01", title: "History and heritage", text: "Build a source-led record of memory, documents and oral accounts.", href: "/history/", label: "Explore the archive" },
  { number: "02", title: "Culture and traditions", text: "Document living knowledge with context, attribution and consent.", href: "/culture/", label: "Explore living heritage" },
  { number: "03", title: "Education and youth", text: "Create a future home for learning, mentorship and opportunity.", href: "/education/", label: "Explore opportunities" },
  { number: "04", title: "Research and sources", text: "Follow the status and source behind each public record.", href: "/research/", label: "Read the approach" },
  { number: "05", title: "Worldwide community", text: "Connect people who want to contribute, learn or collaborate.", href: "/worldwide/", label: "Meet the network" },
  { number: "06", title: "Community development", text: "Share ideas and distinguish proposed work from verified progress.", href: "/development/", label: "Explore priorities" },
];

export default function HomePage() {
  return (
    <main id="main-content">
      <section className="hero" aria-labelledby="home-title">
        <Image className="hero-image" src="/mamozai-hero.webp" alt="" fill priority sizes="100vw" />
        <div className="hero-shade" />
        <div className="hero-content">
          <div className="hero-kicker">A living digital record</div>
          <h1 id="home-title">MAMOZAI</h1>
          <p className="hero-subtitle">One Identity. A Worldwide Community.</p>
          <p className="hero-copy">Preserving our heritage, connecting our people, documenting our homeland, and building opportunities for future generations.</p>
          <div className="hero-actions">
            <Link className="button button-gold" href="/region/">Explore Mamozai <ArrowRight size={16} aria-hidden="true" /></Link>
            <Link className="button button-outline" href="/history/">Discover Our Heritage</Link>
            <Link className="button button-outline" href="/join/">Join Mamozai Worldwide</Link>
          </div>
        </div>
        <div className="hero-caption">Illustrative landscape · Not a verified photograph of Mamozai</div>
      </section>

      <section className="section" aria-labelledby="intro-title">
        <div className="section-inner story-split">
          <div><div className="eyebrow">A shared record</div><h2 id="intro-title">Heritage remembered. Community connected.</h2></div>
          <div>
            <p>Mamozai is a digital platform for preserving community knowledge, documenting Kham Mamozai and connecting people across the worldwide diaspora.</p>
            <p>Records are labeled by status and source. The aim is to make what is known easier to explore—and make gaps visible until people can document them responsibly.</p>
            <Link className="button button-dark" href="/about/">About Mamozai <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <section className="section section-wash" aria-labelledby="discover-title">
        <div className="section-inner">
          <div className="section-heading"><div><div className="eyebrow">Explore the platform</div><h2 id="discover-title">A place for what we know—and what we are learning.</h2></div><p>Explore the platform&apos;s public collections and future programs. Each section is designed to grow through sourced, consented community contributions.</p></div>
          <div className="feature-grid">
            {features.map((item) => <article className="feature-card" key={item.number}><span className="card-index">{item.number} / MAMOZAI</span><h3>{item.title}</h3><p>{item.text}</p><Link href={item.href}>{item.label} <ArrowDownRight size={14} aria-hidden="true" /></Link></article>)}
          </div>
        </div>
      </section>

      <section className="section section-forest" aria-labelledby="map-preview-title">
        <div className="section-inner map-preview">
          <div className="map-preview-art" aria-hidden="true">
            <svg className="topo-art" viewBox="0 0 700 360" fill="none">
              <path d="M-20 241C83 154 130 299 241 210S394 146 491 211 617 303 720 160" stroke="#E7DBA9" strokeWidth="1.1"/><path d="M-30 270C66 190 132 324 253 240S400 180 501 243 629 337 730 196" stroke="#E7DBA9" strokeWidth="1.1"/><path d="M-10 208C96 118 151 260 248 177S406 108 496 175 610 264 715 126" stroke="#E7DBA9" strokeWidth="1.1"/><path d="M12 180C103 92 156 229 258 148S407 78 506 145 623 225 697 92" stroke="#E7DBA9" strokeWidth="1.1"/><path d="M43 305C149 219 188 347 300 270S445 210 548 270 632 354 702 244" stroke="#E7DBA9" strokeWidth="1.1"/>
            </svg>
          </div>
          <div className="map-preview-copy"><div className="eyebrow">Explore the region</div><h3 id="map-preview-title">Map what is known. Leave room for what is not.</h3><p>No verified boundary or location file was supplied. The map can display community-reviewed GeoJSON, KML or KMZ data when available.</p><span className="status-pill">Boundary data pending</span><div className="page-actions"><Link className="button button-gold" href="/map/">Open the interactive map <ArrowRight size={16} aria-hidden="true" /></Link><Link className="button button-outline" href="/region/">Regional profile</Link></div></div>
        </div>
      </section>

      <section className="section" aria-labelledby="updates-title">
        <div className="section-inner story-split">
          <div><div className="eyebrow">Latest verified updates</div><h2 id="updates-title">A clear record starts with a clear source.</h2><span className="status-pill">No verified updates published</span></div>
          <div><p>There are no dated news items in this first release. Future updates will include a publisher, date and source so readers can tell community notices from official records.</p><Link className="button button-dark" href="/news/">Read update standards <ArrowRight size={16} aria-hidden="true" /></Link></div>
        </div>
      </section>

      <section className="section section-wash">
        <div className="section-inner story-split">
          <div><div className="eyebrow">Community participation</div><h2>Bring a memory, a source or a skill.</h2></div>
          <div><p>People can express interest in research, learning, youth programs, translation review and professional exchange. The registration service is not connected yet, so this site does not claim to receive or store submissions.</p><Link className="button button-dark" href="/join/">Explore ways to participate <ArrowRight size={16} aria-hidden="true" /></Link></div>
        </div>
      </section>
    </main>
  );
}
