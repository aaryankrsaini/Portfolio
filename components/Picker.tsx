"use client";

/* "Pick an element": point at anything on the site and see the Playwright
   locator that finds it. Click or tap copies it, Esc leaves. Every
   [data-pick] button on the page switches it on. */

import { useEffect, useRef, useState } from "react";
import { TIERS, bestLocator, pickTarget, type Found } from "@/lib/locator";

export default function Picker() {
  const [on, setOn] = useState(false);
  const [found, setFound] = useState<Found | null>(null);
  const [copied, setCopied] = useState(false);
  const target = useRef<Element | null>(null);
  const box = useRef<HTMLSpanElement>(null);
  const chip = useRef<HTMLElement>(null);

  useEffect(() => {
    if (on) return;
    const start = (e: MouseEvent) => {
      if ((e.target as Element).closest?.("[data-pick]")) setOn(true);
    };
    document.addEventListener("click", start);
    return () => document.removeEventListener("click", start);
  }, [on]);

  useEffect(() => {
    if (!on) return;
    const root = document.documentElement;
    root.classList.add("is-picking");
    let frame = 0;

    const ours = (t: EventTarget | null) => t instanceof Element && !!t.closest(".picker");
    const aim = (t: EventTarget | null) => {
      if (!(t instanceof Element) || ours(t)) return;
      const el = pickTarget(t);
      if (el === target.current) return;
      target.current = el;
      setCopied(false);
      setFound(el ? bestLocator(el) : null);
    };
    const move = (e: PointerEvent) => e.pointerType !== "touch" && aim(e.target);
    const focus = (e: FocusEvent) => aim(e.target);
    const click = (e: MouseEvent) => {
      if (ours(e.target)) return;
      e.preventDefault();
      e.stopPropagation();
      aim(e.target);
      if (!target.current) return;
      navigator.clipboard?.writeText(bestLocator(target.current).code).then(() => setCopied(true), () => {});
    };
    const key = (e: KeyboardEvent) => e.key === "Escape" && setOn(false);

    // follow the element while the page scrolls or a picture moves under it
    const follow = () => {
      frame = requestAnimationFrame(follow);
      const el = target.current;
      if (!el || !box.current || !chip.current) return;
      const r = el.getBoundingClientRect();
      box.current.style.transform = `translate(${r.left - 4}px, ${r.top - 4}px)`;
      box.current.style.width = `${r.width + 8}px`;
      box.current.style.height = `${r.height + 8}px`;
      const c = chip.current.getBoundingClientRect();
      const x = Math.max(8, Math.min(r.left - 4, innerWidth - c.width - 8));
      const above = r.top - c.height - 12;
      const below = r.bottom + 12;
      const y = above > 72 ? above : below + c.height < innerHeight - 84 ? below : Math.max(72, r.top + 8);
      chip.current.style.transform = `translate(${x}px, ${y}px)`;
    };
    frame = requestAnimationFrame(follow);

    document.addEventListener("pointermove", move);
    document.addEventListener("focusin", focus);
    document.addEventListener("click", click, true);
    document.addEventListener("keydown", key);
    return () => {
      cancelAnimationFrame(frame);
      root.classList.remove("is-picking");
      document.removeEventListener("pointermove", move);
      document.removeEventListener("focusin", focus);
      document.removeEventListener("click", click, true);
      document.removeEventListener("keydown", key);
      target.current = null;
      setFound(null);
      setCopied(false);
    };
  }, [on]);

  const tier = found && TIERS[found.tier];

  return (
    <div className="picker">
      {on && (
        <>
          {found && tier && (
            <>
              <span className="lp-box is-live" ref={box} style={{ borderColor: tier.color, background: `${tier.color}2b` }} />
              <code className="lp-chip" ref={chip} style={{ background: tier.color, color: tier.ink }}>
                {found.code}
              </code>
            </>
          )}
          <div className="pick-bar">
            <p>
              {copied ? (
                "Copied. Paste it into a Playwright test."
              ) : (
                <>
                  <span className="on-mouse">Point at anything to see its Playwright locator. Click to copy it.</span>
                  <span className="on-touch">Tap anything to see its Playwright locator.</span>
                </>
              )}
            </p>
            <button type="button" onClick={() => setOn(false)}>
              Done
            </button>
          </div>
        </>
      )}
      <span className="sr" role="status">
        {found?.code}
      </span>
    </div>
  );
}
