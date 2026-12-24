import type { CSSProperties } from "react";
import { me } from "@/lib/content";
import { LINKS } from "@/components/Nav";

/* In the photo he leans on a wall. Here the wall is his name: the letters are
   sized so that their top edge meets his hand on every screen.

   The numbers come from two places. In the 524 x 964 cut-out his hair starts at
   y 18 and his fingers rest at y 638. The first word ends at x 48 and the second
   starts 453 further on, beyond the hand with the watch, so he stands between
   the words and covers neither. The rest are the widths of the words in em, less
   the empty edges of their outer letters, so the ink itself lines up with the
   text above.

   On upright screens the name takes two lines, and he stands behind it in the
   taller cut-out (524 x 1200, down to the shins). The hem of his shirt, at y 727,
   sits on top of the small letters, so the dark letters stand before the light
   trousers.

   It runs while the page is still being read, so nothing moves afterwards. */
const FIT = `(function(){
var root=document.documentElement,scene=document.querySelector(".scene");
function clamp(a,v,b){return Math.max(a,Math.min(b,v))}
function set(o){for(var n in o)root.style.setProperty("--"+n,o[n])}
/* one line: A and S are the words, X is how high his hand rests, C the capitals */
function wide(W,H,A,S,X,C,l,low,head,at){
var gut=clamp(24,W*.0254,64),a=W-2*gut,q=H-low-head,G=453/620;
var em=(a-G*q)/(A+S-G*X),k=(q-X*em)/620,most=W*.00078;
if(k>most){k=most;em=(a-453*k)/(A+S);head=H-low-X*em-620*k}
var top=H-low-C*em;
set({em1:em+"px",em2:em+"px",top1:top+"px",top2:top+"px",x1:(gut-l*em)+"px",x2:(W-gut-S*em)+"px",k:k,px:(gut+at*em-48*k)+"px",py:(head-18*k)+"px",hgut:gut+"px"});
}
function fit(){
var W=scene.clientWidth,H=scene.clientHeight;if(!W||!H)return;
if(matchMedia("(min-aspect-ratio: 1/1)").matches){
/* his hand rests on the n, which is .515em tall */
wide(W,H,2.8,1.827,.515,.7,.016,H*.046,Math.max(74,H*.1),2.8);
}else{
/* two lines .84em apart: the tail of the y falls between the a and the n below.
   The letters are only as large as leaves him room to reach the bottom edge */
var g=clamp(16,W*.045,40),lo=clamp(16,W*.045,34),hd=clamp(88,H*.135,170);
var e=Math.min((W-2*g)/2.755,(.4*(H-hd)-lo)/1.371),b2=H-lo,b1=b2-.84*e,xh=b1-.531*e;
var z=Math.min((xh-hd)/709,W*.96/493),free=W-2*g-493*z;
set({em1:e+"px",em2:e+"px",top1:(b1-.7*e)+"px",top2:(b2-.7*e)+"px",x1:(g-.016*e)+"px",x2:(W-g-1.827*e)+"px",k:z,px:(free>0?g-16*z+free*.25:W/2-266*z)+"px",py:(xh-727*z)+"px",hgut:g+"px"});
}}
fit();var f;addEventListener("resize",function(){cancelAnimationFrame(f);f=requestAnimationFrame(fit)});
})()`;
const INTRO = ["Test", "Break", "Fix", "Build", "Ship"];

const Word = ({ text, from, name }: { text: string; from: number; name: string }) => (
  <span className={`word ${name}`} aria-hidden="true">
    {[...text].map((c, i) => (
      <span key={i} style={{ "--n": from + i } as CSSProperties}>
        <span>{c}</span>
      </span>
    ))}
  </span>
);

const Me = () => (
  <picture>
    <source type="image/avif" media="(min-aspect-ratio: 1/1)" srcSet="/me/lean.avif" />
    <source type="image/webp" media="(min-aspect-ratio: 1/1)" srcSet="/me/lean.webp" />
    <source type="image/avif" srcSet="/me/lean-tall.avif" />
    <source type="image/webp" srcSet="/me/lean-tall.webp" />
    <img
      className="me"
      src="/me/lean.webp"
      alt="Aaryan in a navy shirt and light trousers, leaning on the letters of his own name"
      width={524}
      height={964}
      fetchPriority="high"
    />
  </picture>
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
          <Word text="Aaryan" from={0} name="one" />
          <Word text="Saini" from={6} name="two" />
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
