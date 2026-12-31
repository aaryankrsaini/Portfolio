import type { CSSProperties } from "react";
import { me } from "@/lib/content";
import { LINKS } from "@/components/Nav";

/* He stands between the two words of his name: the letters are sized so that
   they fill the line up to his trousers on every screen.

   The numbers come from two places. In the 280 x 808 cut-out his hair starts at
   y 12, his elbow is at x 13, his belt at y 332 and his ankles at y 650. The rest
   are the widths of the words in em, less the empty edges of their outer
   letters, so the ink itself lines up with the text above.

   On upright screens the name takes two lines, and he stands behind it. His belt
   stays above the small letters, so the dark letters stand before the light
   trousers and never before the dark shirt.

   It runs while the page is still being read, so nothing moves afterwards. */
const FIT = `(function(){
var root=document.documentElement,scene=document.querySelector(".scene");
function clamp(a,v,b){return Math.max(a,Math.min(b,v))}
function set(o){for(var n in o)root.style.setProperty("--"+n,o[n])}
/* one line: the screen ends above his knees, or at his shins when it is narrow */
function wide(W,H){
var gut=clamp(24,W*.0254,64),low=H*.046,head=Math.max(74,H*.1);
var k=Math.min((H-head)/533,W*.0011);head=Math.max(head,H-628*k);
var em=(W-2*gut-215*k)/4.627,top=H-low-.7*em;
/* his legs run a little to the left on their way down, so what is in view decides the middle */
var mid=157-.25*((H-head)/k-488);
set({em1:em+"px",em2:em+"px",top1:top+"px",top2:top+"px",x1:(gut-.016*em)+"px",x2:(W-gut-1.827*em)+"px",k:k,px:(gut+2.8*em+(107.5-mid)*k)+"px",py:(head-12*k)+"px",hgut:gut+"px"});
}
function fit(){
var W=scene.clientWidth,H=scene.clientHeight;if(!W||!H)return;
if(matchMedia("(min-aspect-ratio: 1/1)").matches)wide(W,H);
else{
/* two lines .84em apart: the tail of the y falls between the a and the n below.
   The letters are only as large as leaves him room to reach the bottom edge.
   His hair starts under the two lines of text at the top */
var g=clamp(16,W*.045,40),lo=clamp(16,W*.045,34),hd=clamp(88,H*.135,170),hair=clamp(74,H*.11,120)+58;
var e=Math.min((W-2*g)/2.755,(.4*(H-hd)-lo)/1.371),b2=H-lo,b1=b2-.84*e,xh=b1-.531*e;
var z=Math.min((H-hair)/528,(xh-hair)/326,W*.92/256);
set({em1:e+"px",em2:e+"px",top1:(b1-.7*e)+"px",top2:(b2-.7*e)+"px",x1:(g-.016*e)+"px",x2:(W-g-1.827*e)+"px",k:z,px:(W/2-141*z)+"px",py:(hair-12*z)+"px",hgut:g+"px"});
}}
fit();var f;addEventListener("resize",function(){cancelAnimationFrame(f);f=requestAnimationFrame(fit)});
})()`;
const INTRO = ["Test", "Break", "Fix", "Build", "Ship"];

/* the letters nearest to him come first, so the name grows out of him to both sides */
const Word = ({ text, name }: { text: string; name: "one" | "two" }) => (
  <span className={`word ${name}`} aria-hidden="true">
    {[...text].map((c, i) => (
      <span key={i} style={{ "--n": name === "one" ? text.length - 1 - i : i } as CSSProperties}>
        <span>{c}</span>
      </span>
    ))}
  </span>
);

/* The photo wears the colours of the page: the shirt is the navy of the name, the
   trousers are a pale stone. In the opening he is first a shape in the ink of
   the curtain (.shade), until the light comes down over him */
const Me = () => (
  <div className="stand">
    <div className="sway">
      <picture>
        <source type="image/avif" srcSet="/me/stand.avif" />
        <img
          className="me"
          src="/me/stand.webp"
          alt="Aaryan in a navy shirt and light trousers, smiling, one hand behind his head and the other in his pocket"
          width={280}
          height={808}
          fetchPriority="high"
        />
      </picture>
      <span className="shade" aria-hidden="true">
        <i />
      </span>
    </div>
  </div>
);

export default function Hero() {
  return (
    <section className="hero" aria-label="Introduction">
      {/* the starting animation: what a tester does, then the curtain goes up */}
      <div className="curtain" aria-hidden="true">
        <div className="curtain-words">
          {INTRO.map((w, i) => (
            <span key={w} style={{ "--n": i } as CSSProperties}>
              {w}
            </span>
          ))}
        </div>
      </div>

      <div className="scene">
        <header className="bar">
          <a className="bar-name" href="#top">
            {me.name}
          </a>
          <nav className="bar-links" aria-label="Main">
            {LINKS.map(([href, label]) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
            <a href={me.resume} download>
              Résumé
            </a>
          </nav>
          <button className="bar-menu" type="button" popoverTarget="menu">
            Menu
          </button>
        </header>

        <h1 aria-label={me.name}>
          <Word text="Aaryan" name="one" />
          <Word text="Saini" name="two" />
        </h1>
        <Me />

        <p className="role">
          Junior quality engineer
          <br />
          at{" "}
          <a href={me.company.href} target="_blank" rel="noopener">
            {me.company.name}
          </a>
          , Jaipur
        </p>
      </div>
      <script dangerouslySetInnerHTML={{ __html: FIT }} />

      <div className="say">
        <p className="say-big">
          {me.say[0]} <span>{me.say[1]}</span>
        </p>
        <p className="say-more">{me.lead}</p>
        <div className="go">
          <a className="btn btn-full" href="#work">
            <span>See my projects</span>
          </a>
          <a className="btn" href={me.resume} download>
            <span>Download résumé</span>
          </a>
        </div>
      </div>
    </section>
  );
}
