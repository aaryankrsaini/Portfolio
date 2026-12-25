"use client";

import { useEffect, useRef, useState } from "react";
import {
  siAndroid,
  siCss,
  siFirebase,
  siGit,
  siGithub,
  siGooglechrome,
  siHtml5,
  siJavascript,
  siJira,
  siK6,
  siKeras,
  siMysql,
  siNodedotjs,
  siPostgresql,
  siPostman,
  siPython,
  siReact,
  siShopify,
  siTensorflow,
  siTypescript,
} from "simple-icons";
import { Mark } from "@/components/icons";

/* everything named in the résumé or in a project on this page */
const ICONS = [
  ["Jira", siJira],
  ["Postman", siPostman],
  ["JavaScript", siJavascript],
  ["K6", siK6],
  ["Git", siGit],
  ["TypeScript", siTypescript],
  ["Chrome DevTools", siGooglechrome],
  ["React", siReact],
  ["MySQL", siMysql],
  ["Android", siAndroid],
  ["Python", siPython],
  ["Node.js", siNodedotjs],
  ["PostgreSQL", siPostgresql],
  ["GitHub", siGithub],
  ["Firebase", siFirebase],
  ["HTML", siHtml5],
  ["TensorFlow", siTensorflow],
  ["CSS", siCss],
  ["Shopify", siShopify],
  ["Keras", siKeras],
] as const;

/** a dark tray of round icons that glides by; it waits while the pointer is on it */
export default function Strip() {
  const [still, setStill] = useState(false);
  const run = useRef<HTMLDivElement>(null);

  // the length of one round in pixels: a percentage would keep it off the compositor
  useEffect(() => {
    const one = run.current!.firstElementChild!;
    const size = new ResizeObserver(() => run.current?.style.setProperty("--one", `${one.getBoundingClientRect().width}px`));
    size.observe(one);
    return () => size.disconnect();
  }, []);

  return (
    <div className={`strip${still ? " is-still" : ""}`}>
      <div className="strip-run" ref={run}>
        {[0, 1, 2, 3].map((n) => (
          <ul key={n} aria-label={n ? undefined : "Technologies I work with"} aria-hidden={n ? true : undefined}>
            {ICONS.map(([name, icon]) => (
              <li key={name} title={name} className={name === "MySQL" ? "is-small" : undefined}>
                <Mark d={icon.path} />
                {!n && <span className="sr">{name}</span>}
              </li>
            ))}
          </ul>
        ))}
      </div>
      <button type="button" onClick={() => setStill(!still)}>
        {still ? "Play" : "Pause"} <span className="sr">the moving icons</span>
      </button>
    </div>
  );
}
