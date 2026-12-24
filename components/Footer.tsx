import type { CSSProperties } from "react";
import { siGithub } from "simple-icons";
import { footer, me } from "@/lib/content";
import { CopyIcon, FileIcon, LINKEDIN, MailIcon, Mark } from "@/components/icons";

/* Sits still underneath while the page lifts off it. The verbs run through once
   and come to rest on the first, which is his job. */
const VERBS = [...footer.verbs.slice(1), footer.verbs[0]];

export default function Footer() {
  return (
    <footer className="foot">
      <div className="foot-top">
        <div>
          <p>{footer.ask}</p>
          <h2 aria-label={`Let's ${footer.verbs[0]} something great together`}>
            <span aria-hidden="true">
              <span className="line">
                Let&rsquo;s{" "}
                <span className="verbs">
                  {VERBS.map((v, i) => (
                    <span key={v} style={{ "--n": i } as CSSProperties}>
                      {v}
                    </span>
                  ))}
                </span>
              </span>
              <span className="line">something great</span>
              <span className="line">together</span>
            </span>
          </h2>
        </div>

        <div className="foot-facts">
          <dl>
            {footer.facts.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <a className="foot-mail" href={`mailto:${me.email}`}>
            {me.email}
          </a>
          <nav className="foot-links" aria-label="Contact">
            <a href={`mailto:${me.email}`} aria-label="Write an email">
              <MailIcon />
            </a>
            <button type="button" data-copy={me.email} aria-label="Copy email address">
              <CopyIcon />
            </button>
            <a href={me.linkedin} target="_blank" rel="me noopener" aria-label="LinkedIn">
              <Mark d={LINKEDIN} />
            </a>
            <a href={me.github} target="_blank" rel="me noopener" aria-label="GitHub">
              <Mark d={siGithub.path} />
            </a>
            <a href={me.resume} download aria-label="Download my résumé">
              <FileIcon />
            </a>
            <span className="copied" role="status" />
          </nav>
          <p className="foot-end">
            <span>&copy; 2026 {me.name}</span>
            <a href="#top">Back to top</a>
          </p>
        </div>
      </div>

      {/* plain text, not a drawing: only this can move without being redrawn */}
      <p className="foot-name" aria-hidden="true">
        <span>{me.short}</span>
      </p>
    </footer>
  );
}
