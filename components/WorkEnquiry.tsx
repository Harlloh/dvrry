import { site } from "@/content/site";

export function WorkEnquiry({ title }: { title: string }) {
  const subject = encodeURIComponent(`Artwork enquiry — ${title}`);

  return (
    <div className="work-enquiry" role="group" aria-label={`Enquire about ${title}`}>
      <span className="label">Enquire about this work</span>
      <div className="enquiry-links">
        <a href={`${site.mail}?subject=${subject}`}>Email</a>
        <a href={site.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a>
      </div>
    </div>
  );
}
