import type { CSSProperties } from "react";
import { me } from "@/lib/content";

export const LINKS = [
  ["#work", "Projects"],
  ["#experience", "Experience"],
  ["#skills", "Skills"],
  ["#contact", "Contact"],
];

/* The links in the opening scroll away with it. From then on a round button
   stays in the corner and opens the same places across the whole screen. */
export default function Nav() {
  return (
    <>
      <button className="fab" type="button" popoverTarget="menu" aria-label="Menu">
        <i />
        <i />
      </button>

      <div className="menu" id="menu" popover="auto">
        <button className="menu-close" type="button" popoverTarget="menu" popoverTargetAction="hide" aria-label="Close the menu">
          <i />
          <i />
        </button>
        <nav aria-label="Menu">
          {LINKS.map(([href, label], i) => (
            <a key={href} href={href} style={{ "--n": i } as CSSProperties}>
              <span>{label}</span>
            </a>
          ))}
          <a href={me.resume} download style={{ "--n": LINKS.length } as CSSProperties}>
            <span>Résumé</span>
          </a>
        </nav>
        {/* he looks towards the links */}
        <picture>
          <source type="image/avif" srcSet="/me/lean.avif" />
          <img className="menu-me" src="/me/lean.webp" alt="" width={524} height={964} loading="lazy" />
        </picture>
        <p>
          <a href={`mailto:${me.email}`}>{me.email}</a>
        </p>
      </div>
    </>
  );
}
