import Image from "next/image";
import { site, works, expedition } from "@/content/site";
import { Blade } from "@/components/Blade";
import { WorksIndex } from "@/components/WorksIndex";
import { Ticker } from "@/components/Ticker";
import { ViewerProvider } from "@/components/ViewerProvider";
import { OpenButton } from "@/components/OpenButton";

const ROMAN = ["I", "II", "III", "IV", "V"];

export default function Home() {
  let flat = 0; // index of each piece across all works, shared with the viewer
  return (
    <ViewerProvider>
      <div className="wrap">
        <nav aria-label="Primary">
          <a className="name" href="#top">{site.name}</a>
          <ul>
            <li><a href="#works">Works</a></li>
            <li><a href="#expedition">Expedition</a></li>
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
            <WorksIndex works={works} />
          </div>
        </section>

        <section className="expo" id="expedition">
          <div className="wrap">
            <div className="sec-head"><h2>{expedition.title}</h2><span className="label">Opening soon</span></div>
            <h3>{expedition.headline}</h3>
            <div className="expo-intro">
              {expedition.intro.map((t) => <p key={t}>{t}</p>)}
            </div>

            <div className="wall">
              {expedition.works.map((wk) => {
                const single = wk.pieces.length === 1;
                return (
                  <div className="work" key={wk.name}>
                    <div className="work-head"><h4>{wk.name}</h4><span className="label">{wk.label}</span></div>
                    <div className={`work-body${single ? " single" : ""}`}>
                      <div className={`work-imgs${single ? "" : " triptych"}`}>
                        {wk.pieces.map((pc, k) => (
                          <figure key={pc.src}>
                            <OpenButton index={flat++} label={pc.title}>
                              <span className="slot">
                                <Image src={pc.src} alt={pc.alt} fill sizes="(max-width: 560px) 100vw, (max-width: 860px) 33vw, 420px" />
                              </span>
                            </OpenButton>
                            <figcaption><span>{single ? pc.title : `${ROMAN[k]}. ${pc.title}`}</span></figcaption>
                          </figure>
                        ))}
                      </div>
                      <div className="writeup">
                        {wk.lead && <p className="lead">{wk.lead}</p>}
                        <dl className="specs">
                          {wk.details.map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>))}
                        </dl>
                        {wk.writeUp.map((t) => <p key={t}>{t}</p>)}
                      </div>
                    </div>
                  </div>
                );
              })}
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
            <span className="label">Commissions, press, and expedition enquiries</span><br />
            <a className="contact-link" href={site.whatsapp}>Message on WhatsApp</a>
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
