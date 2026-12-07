import Image from "next/image";
import { otherWorks } from "@/content/site";
import { OpenButton } from "./OpenButton";

export function WorksIndex() {
  return (
    <div className="works-gallery">
      {otherWorks.map((work, index) => (
        <article className="gallery-item" key={work.src}>
          <OpenButton index={index} label={work.title}>
            <span className="gallery-cover single">
              <Image src={work.src} alt={work.alt} fill sizes="(max-width: 760px) 100vw, 33vw" />
            </span>
          </OpenButton>
          <h3>{work.title}</h3>
          <span>{work.medium} · {work.year}</span>
        </article>
      ))}
    </div>
  );
}
