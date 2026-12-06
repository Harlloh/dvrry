import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { exhibition, site } from "@/content/site";

const ROMAN = ["I", "II", "III", "IV", "V"];

export function generateStaticParams() {
  return exhibition.works.map((work) => ({ slug: work.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const work = exhibition.works.find((item) => item.slug === slug);
  if (!work) return {};
  return {
    title: `${work.name} — Dvrry`,
    description: work.writeUp[0],
  };
}

export default async function WorkPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const work = exhibition.works.find((item) => item.slug === slug);
  if (!work) notFound();

  const workIndex = exhibition.works.findIndex((item) => item.slug === slug);
  const previous = exhibition.works[(workIndex - 1 + exhibition.works.length) % exhibition.works.length];
  const next = exhibition.works[(workIndex + 1) % exhibition.works.length];
  const single = work.pieces.length === 1;

  return (
    <>
      <nav className="detail-nav" aria-label="Primary">
        <div className="wrap detail-nav-inner">
          <Link className="name" href="/">Dvrry</Link>
          <Link className="back-link" href="/#exhibition">← Exhibition</Link>
        </div>
      </nav>

      <main className="work-detail">
        <header className="work-detail-header wrap">
          <div>
            <span className="label">{work.label}</span>
            <h1>{work.name}</h1>
          </div>
          {work.lead && <p className="work-detail-lead">{work.lead}</p>}
        </header>

        <section className="work-detail-gallery wrap" aria-label={`${work.name} artworks`}>
          {work.pieces.map((piece, index) => (
            <figure key={piece.src} className={single ? "detail-piece single-piece" : "detail-piece"}>
              <div className="detail-image">
                <Image
                  src={piece.src}
                  alt={piece.alt}
                  fill
                  sizes={single ? "(max-width: 860px) 100vw, 720px" : "(max-width: 860px) 100vw, 33vw"}
                  priority={index === 0}
                />
              </div>
              <figcaption>
                <span>{piece.title}</span>
                {!single && <span>{ROMAN[index]} / {ROMAN[work.pieces.length - 1]}</span>}
              </figcaption>
            </figure>
          ))}
        </section>

        <section className="work-detail-story wrap">
          <dl className="detail-specs">
            {work.details.map(([key, value]) => (
              <div key={key}>
                <dt>{key}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <div className="detail-copy">
            {work.writeUp.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <a className="detail-enquiry" href={site.whatsapp} target="_blank" rel="noopener noreferrer">
              Enquire about this work ↗
            </a>
          </div>
        </section>

        <nav className="work-detail-pagination wrap" aria-label="Other works">
          <Link href={`/works/${previous.slug}`}>
            <span className="label">Previous</span>
            <strong>{previous.name}</strong>
          </Link>
          <Link href={`/works/${next.slug}`}>
            <span className="label">Next</span>
            <strong>{next.name}</strong>
          </Link>
        </nav>
      </main>
    </>
  );
}
