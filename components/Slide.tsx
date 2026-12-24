"use client";

import { useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import type { Project, Shot } from "@/lib/content";
import { PickIcon } from "@/components/icons";
import Rise from "@/components/Rise";

const isLong = (s: Shot) => s.h > s.w * 2 && s.w > 1000;
const files = (s: Shot, type: string) => (s.small ? `/real/${s.file}-s.${type} 860w, ` : "") + `/real/${s.file}.${type} ${s.w}w`;

/* One project fills the screen, and the next one slides over it. Its real
   screenshots are tabs in one browser window, so there is only ever one picture
   to look at and it is always clear what it is. */
export default function Slide({ project: p }: { project: Project }) {
  const [open, setOpen] = useState(0);
  const tabs = useRef<HTMLDivElement>(null);

  const keys = (e: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (open + step + p.shots.length) % p.shots.length;
    setOpen(next);
    (tabs.current!.children[next] as HTMLElement).focus();
  };

  return (
    <article className={`slide slide-${p.id}`} id={p.id} aria-labelledby={`${p.id}-h`}>
      <div className="slide-in">
        <div className="slide-words">
          <h3 id={`${p.id}-h`} aria-label={p.name}>
            <Rise text={p.name} />
          </h3>
          <p className="kind">{p.kind}</p>
          <div className="slide-more">
            <p className="sum">{p.summary}</p>
            <ul>
              {p.points.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <p className="built">
              {p.built}. {p.note}
            </p>
            <div className="go">
              {p.link && (
                <a className="btn btn-full" href={p.link.href} target="_blank" rel="noopener">
                  <span>{p.link.label}</span>
                </a>
              )}
              {p.id === "locator" && (
                <button className="btn btn-full" type="button" data-pick>
                  <PickIcon />
                  <span>Try it on this page</span>
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="win">
          <div className="tabs" role="tablist" aria-label={`Pictures of ${p.name}`} ref={tabs} onKeyDown={keys}>
            {p.shots.map((s, i) => (
              <button
                key={s.file}
                type="button"
                role="tab"
                id={`${p.id}-tab-${i}`}
                aria-selected={open === i}
                aria-controls={`${p.id}-view`}
                tabIndex={open === i ? 0 : -1}
                onClick={() => setOpen(i)}
              >
                {s.tab}
              </button>
            ))}
          </div>
          {/* a click on the picture does what the button beside it does */}
          <div
            className="view"
            id={`${p.id}-view`}
            role="tabpanel"
            aria-labelledby={`${p.id}-tab-${open}`}
            data-bubble={p.link?.short}
            onClick={() => p.link && window.open(p.link.href, "_blank", "noopener")}
          >
            {p.shots.map((s, i) => (
              <div key={s.file} className={`shot${open === i ? " is-open" : ""}${s.whole ? " is-whole" : ""}${isLong(s) ? " long" : ""}`} style={isLong(s) ? ({ "--shape": s.h / s.w } as CSSProperties) : undefined}>
                <picture>
                  <source type="image/avif" srcSet={files(s, "avif")} sizes="(min-width: 1000px) 62vw, 94vw" />
                  <img src={`/real/${s.file}.webp`} srcSet={files(s, "webp")} sizes="(min-width: 1000px) 62vw, 94vw" alt={s.alt} width={s.w} height={s.h} loading="lazy" decoding="async" />
                </picture>
              </div>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
