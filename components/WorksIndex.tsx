import Image from "next/image";
import Link from "next/link";
import { exhibition } from "@/content/site";

export function WorksIndex() {
  return (
    <div className="works-gallery">
      {exhibition.works.map(({ name, slug, cover, pieces }) => {
        const first = pieces[0];
        const title = cover ? name : first.title;
        const photo = (
          <span className={cover ? "gallery-cover" : "gallery-cover single"}>
            <Image src={cover ?? first.src} alt={cover ? pieces.map(p => p.title).join(", ") : first.alt}
              fill sizes="(max-width: 760px) 100vw, 33vw" />
          </span>
        );
        return (
          <article className="gallery-item" key={name}>
            <Link className="gallery-link" href={`/works/${slug}`} aria-label={`View ${title}`}>
              {photo}
            </Link>
            <h3>{title}</h3>
            <Link className="gallery-detail-link" href={`/works/${slug}`}>View collection <span aria-hidden="true">↗</span></Link>
          </article>
        );
      })}
    </div>
  );
}
