import { degree, prizes } from "@/lib/content";
import Rise from "@/components/Rise";

/* The zero of the large font has a line through it, so the round capital stands
   in for it on screen. Screen readers get the real number. */
const Figure = ({ children }: { children: string }) => (
  <>
    <span aria-hidden="true">{children.replaceAll("0", "O")}</span>
    <span className="sr">{children}</span>
  </>
);

/* a ring of ten parts, one for each point of the ten */
const R = 92;
const point = (at: number) => {
  const a = (at / 10) * 2 * Math.PI - Math.PI / 2;
  return `${(100 + R * Math.cos(a)).toFixed(2)} ${(100 + R * Math.sin(a)).toFixed(2)}`;
};
const GAP = 0.07;
const arc = (from: number, to: number) => `M${point(from)}A${R} ${R} 0 0 1 ${point(to)}`;

export default function Study() {
  const score = Number(degree.score);
  return (
    <div className="study">
      <h3 className="study-h" aria-label="Education and awards">
        <Rise text="Education and awards" />
      </h3>

      <div className="study-in">
        <article className="degree">
          <div>
            <h4>{degree.name}</h4>
            <p>{degree.where}</p>
          </div>
          <div className="dial">
            <svg viewBox="0 0 200 200" fill="none" strokeWidth="7" aria-hidden="true">
              {Array.from({ length: 10 }, (_, i) => {
                const full = Math.min(1, Math.max(0, score - i));
                const long = 1 - 2 * GAP;
                return (
                  <g key={i}>
                    <path className="dial-off" d={arc(i + GAP, i + GAP + long)} />
                    {full > 0 && <path className="dial-on" d={arc(i + GAP, i + GAP + long * full)} />}
                  </g>
                );
              })}
            </svg>
            <p>
              <b>
                <Figure>{degree.score}</Figure>
              </b>
              CGPA out of 10
            </p>
          </div>
        </article>

        <ul className="prizes">
          {prizes.map((p) => (
            <li key={p.what}>
              <b>
                <Figure>{p.figure}</Figure>
              </b>
              <div>
                <h4>{p.what}</h4>
                <p>{p.where}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
