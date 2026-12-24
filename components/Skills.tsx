import { siCss, siGit, siGithub, siGooglechrome, siHtml5, siJavascript, siJira, siK6, siMysql, siPostgresql, siPostman, siPython } from "simple-icons";
import { also, testing } from "@/lib/content";
import { Mark } from "@/components/icons";
import Belt from "@/components/Belt";
import Rise from "@/components/Rise";

/* what each tool is for, in the words of the résumé */
const TOOLS = [
  ["Jira", "Tracking bugs", siJira],
  ["Postman", "API testing, basics", siPostman],
  ["K6", "Performance testing", siK6],
  ["Chrome DevTools", "Looking inside a page", siGooglechrome],
  ["Git", "Version control", siGit],
  ["GitHub", "Sharing code", siGithub],
  ["JavaScript", "Extensions and Node.js", siJavascript],
  ["Python", "AI models", siPython],
  ["MySQL", "Database testing", siMysql],
  ["PostgreSQL", "Basics", siPostgresql],
  ["HTML", "Websites", siHtml5],
  ["CSS", "Websites", siCss],
] as const;

export default function Skills() {
  return (
    <section className="skills" id="skills" aria-labelledby="skills-h">
      <div className="wrap">
        <h2 id="skills-h" aria-label="Skills">
          <Rise text="Skills" />
        </h2>
      </div>

      <Belt words={testing.map((t) => t.name)} />

      <div className="wrap">
        <ul className="kinds">
          {testing.map((t) => (
            <li key={t.name}>
              <h3>{t.name}</h3>
              <p>{t.asks}</p>
            </li>
          ))}
        </ul>

        <ul className="tools" aria-label="Tools I use">
          {TOOLS.map(([name, use, icon]) => (
            <li key={name}>
              <Mark d={icon.path} />
              <b>{name}</b>
              <small>{use}</small>
            </li>
          ))}
        </ul>

        <dl className="also">
          {also.map((s) => (
            <div key={s.name}>
              <dt>{s.name}</dt>
              <dd>{s.items}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
