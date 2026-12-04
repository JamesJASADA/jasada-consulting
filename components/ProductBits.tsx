import { Link } from "@carbon/react";
import { YSS } from "@/lib/youth-sports-site";

/** mailto link to the single approved public contact address. */
export function ContactEmailLink() {
  return <Link href={`mailto:${YSS.contactEmail}`}>{YSS.contactEmail}</Link>;
}

/** Highlighted notice block used for key disclosures. */
export function Callout({
  title,
  children,
}: Readonly<{ title?: string; children: React.ReactNode }>) {
  return (
    <aside className="callout" aria-label={title}>
      {title ? <p className="callout__title">{title}</p> : null}
      {children}
    </aside>
  );
}

/**
 * Static, non-interactive illustration used on the SMS opt-in demonstration page.
 * It deliberately renders no form controls, buttons or scripts: everything inside
 * is plain text and styling, and all names, numbers and messages are fictional.
 */
export function MockupFrame({
  caption,
  children,
}: Readonly<{ caption: string; children: React.ReactNode }>) {
  return (
    <figure className="mock-frame">
      <p className="mock-frame__banner">
        Demonstration mockup · Fictional data · Not a working form
      </p>
      <div className="mock-frame__body">{children}</div>
      <figcaption className="mock-frame__caption">{caption}</figcaption>
    </figure>
  );
}
