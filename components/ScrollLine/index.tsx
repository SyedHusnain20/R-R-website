"use client";

import { useEffect, useRef } from "react";

const STACKED_BELOW = 768;
const CORNER = 20;

/** Distance from the top of `root`, ignoring transforms from reveal animations. */
function topWithin(el: HTMLElement, root: HTMLElement) {
  let top = 0;
  let node: HTMLElement | null = el;
  while (node && node !== root) {
    top += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return top;
}

/**
 * A line that leaves the hero globe, turns into the left margin and grows as
 * the visitor scrolls, with a dot at each section heading.
 */
export default function ScrollLine({ children }: { children: React.ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const svg = svgRef.current;
    if (!root || !svg) return;

    const [track, line] = svg.querySelectorAll("path");
    const dots = svg.querySelector("g")!;
    const head = svg.querySelector<SVGCircleElement>(".rr-line-head")!;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let length = 0;
    let turnLength = 0;
    let turnY = 0;
    let stops: { dot: SVGCircleElement; y: number }[] = [];
    let raf = 0;

    const update = () => {
      raf = 0;
      if (!length) return;
      const top = -root.getBoundingClientRect().top;
      const reading = top + window.innerHeight * 0.62;
      const span = window.innerHeight * 0.3;
      const atEnd = top + window.innerHeight >= root.clientHeight - 4;
      // The turn takes `span` of scrolling; after it, the line follows the page.
      const wanted =
        reading < turnY + span
          ? (turnLength * (reading - turnY + span * 0.6)) / (span * 1.6)
          : turnLength + reading - turnY - span;
      const drawn = still || atEnd ? length : Math.max(0, Math.min(length, wanted));

      line.style.strokeDashoffset = String(length - drawn);
      const tip = line.getPointAtLength(drawn);
      head.setAttribute("cx", String(tip.x));
      head.setAttribute("cy", String(tip.y));
      head.style.opacity = drawn > 2 && drawn < length - 2 ? "1" : "0";
      for (const { dot, y } of stops) {
        dot.dataset.on = String(drawn > turnLength && tip.y >= y - 2);
      }
    };

    const layout = () => {
      const sections = Array.from(root.querySelectorAll<HTMLElement>(":scope > section"));
      const headings = sections
        .slice(1)
        .map((section) => section.querySelector("h2"))
        .filter((h) => h !== null);
      if (!headings.length) return;

      const w = root.clientWidth;
      const h = root.clientHeight;
      const small = w < STACKED_BELOW;
      const heroEnd = topWithin(sections[0], root) + sections[0].offsetHeight;
      const x = Math.max(9, Math.min(w * 0.022, 40));
      const startX = w * (small ? 0.6 : 0.755);
      const ys = headings.map(
        (el) => topWithin(el, root) + parseFloat(getComputedStyle(el).fontSize) * 0.5
      );
      const end = ys[ys.length - 1];

      turnY = heroEnd + (small ? 26 : 44);
      svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
      svg.style.height = `${h}px`;
      const d = `M${startX} ${heroEnd - (small ? 14 : 26)}V${turnY - CORNER}Q${startX} ${turnY} ${startX - CORNER} ${turnY}H${x + CORNER}Q${x} ${turnY} ${x} ${turnY + CORNER}V${end}`;
      track.setAttribute("d", d);
      line.setAttribute("d", d);
      length = line.getTotalLength();
      turnLength = length - (end - turnY - CORNER);
      line.style.strokeDasharray = String(length);

      stops = ys.map((y) => {
        const dot = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        dot.setAttribute("cx", String(x));
        dot.setAttribute("cy", String(y));
        return { dot, y };
      });
      dots.replaceChildren(...stops.map(({ dot }) => dot));
      update();
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    const ro = new ResizeObserver(layout);
    ro.observe(root);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      if (raf) cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div ref={rootRef} className="relative">
      {children}
      <svg ref={svgRef} aria-hidden="true" className="rr-line">
        <path className="rr-line-track" />
        <path className="rr-line-drawn" />
        <g />
        <circle className="rr-line-head" />
      </svg>
    </div>
  );
}
