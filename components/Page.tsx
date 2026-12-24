"use client";

/* Small page behaviour. No effect is tied to the scroll position: measured at
   120 Hz, a single CSS scroll timeline anywhere on the page made Chrome late
   for 1 frame in 8, against 1 in 500 without. Things play when they come into
   view instead, as transforms on the compositor. */

import { useEffect } from "react";

export default function Page() {
  useEffect(() => {
    const root = document.documentElement;
    const click = (e: MouseEvent) => {
      const at = e.target as Element;
      // choosing a place in the menu also closes the menu
      if (at.closest(".menu nav a")) document.querySelector<HTMLElement>("#menu")!.hidePopover();

      const copy = at.closest<HTMLElement>("[data-copy]");
      if (!copy) return;
      const say = copy.parentElement!.querySelector(".copied")!;
      navigator.clipboard?.writeText(copy.dataset.copy!).then(
        () => {
          say.textContent = "Copied";
          setTimeout(() => (say.textContent = ""), 1800);
        },
        () => {},
      );
    };
    document.addEventListener("click", click);

    // each heading, window and row comes in once, when it can be seen
    root.classList.add("is-live");
    const once = new IntersectionObserver(
      (all) =>
        all.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("is-seen");
          once.unobserve(e.target);
        }),
      { threshold: 0.2 },
    );
    document.querySelectorAll("h2, h3, .win, .results, .tools").forEach((e) => once.observe(e));

    // the round menu button takes over once the links of the opening are gone
    const links = new IntersectionObserver(([e]) => root.classList.toggle("is-past", !e.isIntersecting), { rootMargin: "-45% 0px 99999px 0px" });
    links.observe(document.querySelector(".hero-end")!);

    // the footer waits underneath the page the whole time, so it only moves
    // once the end of the page has come up into view
    const foot = document.querySelector(".foot")!;
    const end = new IntersectionObserver(([e]) => foot.classList.toggle("is-seen", e.isIntersecting), { rootMargin: "99999px 0px -120px 0px" });
    end.observe(document.querySelector(".page-end")!);
    // the browser takes the footer, the opening, and a project under the next
    // one, to be on screen already. Someone who tabs into them would not see where they are,
    // so the page goes to the place where nothing lies on top
    const reach = (e: FocusEvent) => {
      const at = e.target as Element;
      if (!at.matches(":focus-visible")) return;
      const slide = at.closest<HTMLElement>(".slide");
      const hero = at.closest(".hero");
      if (hero && getComputedStyle(hero).position === "sticky") window.scrollTo({ top: 0 });
      else if (foot.contains(at) && getComputedStyle(foot).position === "sticky") window.scrollTo({ top: root.scrollHeight });
      else if (slide && getComputedStyle(slide).position === "sticky") {
        const all = slide.parentElement!;
        window.scrollTo({ top: all.getBoundingClientRect().top + scrollY + [...all.children].indexOf(slide) * slide.offsetHeight });
      }
    };
    document.addEventListener("focusin", reach);

    // over a project picture the pointer becomes a round button
    const bubble = document.querySelector<HTMLElement>(".bubble")!;
    let x = 0, y = 0, bx = 0, by = 0, frame = 0;
    const follow = () => {
      bx += (x - bx) * 0.2;
      by += (y - by) * 0.2;
      bubble.style.transform = `translate(${bx}px, ${by}px)`;
      frame = Math.abs(x - bx) + Math.abs(y - by) > 0.3 ? requestAnimationFrame(follow) : 0;
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const on = (e.target as Element).closest<HTMLElement>("[data-bubble]");
      const was = bubble.classList.contains("is-on");
      if (on && !root.classList.contains("is-picking")) {
        bubble.firstElementChild!.textContent = on.dataset.bubble!;
        x = e.clientX;
        y = e.clientY;
        if (!was) {
          bx = x;
          by = y;
        }
        bubble.classList.add("is-on");
        frame ||= requestAnimationFrame(follow);
      } else if (was) bubble.classList.remove("is-on");
    };
    document.addEventListener("pointermove", move, { passive: true });

    // get the project pictures ready while the opening is being read, so none
    // has to load or unpack in the middle of a scroll. They wait until the
    // opening itself has loaded, or a slow phone would have to share its line
    const net = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    let early = 0;
    const prepare = () => {
      early = window.setTimeout(() => {
        if (net?.saveData) return;
        document.querySelectorAll<HTMLImageElement>("img[loading=lazy]").forEach((img) => {
          img.loading = "eager";
          img.decode().catch(() => {});
        });
      }, 2600);
    };
    if (document.readyState === "complete") prepare();
    else window.addEventListener("load", prepare, { once: true });

    return () => {
      document.removeEventListener("click", click);
      document.removeEventListener("focusin", reach);
      document.removeEventListener("pointermove", move);
      once.disconnect();
      links.disconnect();
      end.disconnect();
      window.removeEventListener("load", prepare);
      clearTimeout(early);
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <div className="bubble" aria-hidden="true">
      <span />
    </div>
  );
}
