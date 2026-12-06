import Image from "next/image";
import Link from "next/link";
import { site, exhibition } from "@/content/site";
import { Blade } from "@/components/Blade";
import { WorksIndex } from "@/components/WorksIndex";
import { Ticker } from "@/components/Ticker";
import { ViewerProvider } from "@/components/ViewerProvider";

export default function Home() {
  return (
    <ViewerProvider>
      <div className="wrap">
        <nav aria-label="Primary">
          <a className="name" href="#top">{site.name}</a>
          <ul>
            <li><a href="#works">Works</a></li>
            <li><a href="#exhibition">Exhibition</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
      </div>

      <header className="hero" id="top">
        <div className="wrap">
          <div className="logo-wrap">
            <Image src="/dvrry-logo.png" alt="Dvrry, hand-lettered signature" fill priority sizes="(max-width: 1100px) 100vw, 1100px" style={{ objectFit: "contain" }} />
          </div>
        </div>
        <Blade />
      </header>

      <Ticker />

      <main>
        <section id="works" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="sec-head"><h2>Works</h2><span className="label">Select a work to view it</span></div>
            <WorksIndex />
          </div>
        </section>

        <section className="expo" id="exhibition">
          <div className="wrap">
            <div className="sec-head"><h2>{exhibition.title}</h2><span className="label">Opening soon</span></div>
            <h3>{exhibition.headline}</h3>
            <div className="expo-intro">
              {exhibition.intro.map((t) => <p key={t}>{t}</p>)}
            </div>

            <div className="exhibition-index">
              {exhibition.works.map((wk, index) => (
                <Link className="exhibition-card" href={`/works/${wk.slug}`} key={wk.name}>
                  <span className="exhibition-number">0{index + 1}</span>
                  <span className="exhibition-thumb">
                    <Image src={wk.cover ?? wk.pieces[0].src} alt="" fill sizes="(max-width: 760px) 100vw, 33vw" />
                  </span>
                  <span className="exhibition-card-copy">
                    <span className="label">{wk.label}</span>
                    <h4>{wk.name}</h4>
                    <span className="exhibition-open">Explore work <span aria-hidden="true">↗</span></span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section id="about">
          <div className="wrap">
            <div className="sec-head"><h2>About</h2><span className="label">Artist statement</span></div>
            <div className="about-grid">
              <h3>{site.statement.heading}</h3>
              <div>{site.statement.body.map((t) => <p key={t}>{t}</p>)}</div>
            </div>
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="wrap">
            <span className="label">Commissions, press, and exhibition enquiries</span><br />
            <a className="contact-link" href={site.mail}>Email us</a>
            <div className="socials">
              {site.socials.map((s) => <a key={s.label} href={s.href}>{s.label}</a>)}
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <span className="label">{site.name}, 2026</span>
        </div>
      </footer>
    </ViewerProvider>
  );
}
