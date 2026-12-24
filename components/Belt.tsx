"use client";

import { useEffect, useRef, useState } from "react";

/** the kinds of testing, passing by in very large letters; it can be stopped */
export default function Belt({ words }: { words: string[] }) {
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
    <div className={`belt${still ? " is-still" : ""}`}>
      <div className="belt-run" aria-hidden="true" ref={run}>
        {[0, 1].map((n) => (
          <span key={n}>
            {words.map((w) => (
              <span key={w}>{w}</span>
            ))}
          </span>
        ))}
      </div>
      <button type="button" onClick={() => setStill(!still)}>
        {still ? "Play" : "Pause"} <span className="sr">the moving words</span>
      </button>
    </div>
  );
}
