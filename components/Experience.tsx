import { jobs } from "@/lib/content";
import Rise from "@/components/Rise";
import Study from "@/components/Study";

export default function Experience() {
  return (
    <section className="exp" id="experience" aria-labelledby="exp-h">
      <div className="wrap">
        <h2 id="exp-h" aria-label="Experience">
          <Rise text="Experience" />
        </h2>

        <div className="rows">
          {jobs.map((j) => (
            <article className="row sweep" key={j.company} aria-label={`${j.role}, ${j.company}`}>
              <img src={j.logo} alt="" width={76} height={76} loading="lazy" />
              <div>
                <h3>{j.role}</h3>
                <p>
                  <a href={j.href} target="_blank" rel="noopener">
                    {j.company}
                  </a>
                  <br />
                  {j.when}
                </p>
              </div>
              <ul>
                {j.did.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <Study />
      </div>
    </section>
  );
}
