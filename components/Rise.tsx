import type { CSSProperties } from "react";

/* the empty edge a letter has on its left. Taken off, so that at this size every
   line starts exactly where the small text below it starts */
const edge = (c: string) => ("BDEFHIKLMNPR".includes(c) ? 0.055 : "CGOQS".includes(c) ? 0.025 : 0.01);

/** Large letters that come up from behind their own edge, one after another.
    The heading around them carries the text for screen readers. */
export default function Rise({ text }: { text: string }) {
  let n = 0;
  return (
    <span className="rise" aria-hidden="true">
      {text.split(" ").map((word, w) => (
        <span className="rise-word" key={w} style={{ "--edge": `${edge(word[0])}em` } as CSSProperties}>
          {[...word].map((c, i) => (
            <span key={i} style={{ "--n": n++ } as CSSProperties}>
              {c}
            </span>
          ))}
        </span>
      ))}
    </span>
  );
}
