import { more, projects } from "@/lib/content";
import Rise from "@/components/Rise";
import Slide from "@/components/Slide";

export default function Work() {
  return (
    <section className="work" id="work" aria-labelledby="work-h">
      <div className="work-head wrap">
        <h2 id="work-h" aria-label="Projects">
          <Rise text="Projects" />
        </h2>
        <p>One full system for a client, and three tools that make testing easier.</p>
      </div>

      <div className="slides">
        {projects.map((p) => (
          <Slide project={p} key={p.id} />
        ))}
      </div>

      <div className="more">
        <div className="wrap">
          <h3 aria-label="Also worked on">
            <Rise text="Also worked on" />
          </h3>
          <ul>
            {more.map((m) => (
              <li className="sweep" key={m.name}>
                <h4>
                  {m.href ? (
                    <a href={m.href} target="_blank" rel="noopener">
                      {m.name}
                    </a>
                  ) : (
                    m.name
                  )}
                </h4>
                <p>{m.what}</p>
                <p>{m.with}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
