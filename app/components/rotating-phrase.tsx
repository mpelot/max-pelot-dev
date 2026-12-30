"use client";

import { useEffect, useState } from "react";

const phrases = ["Business Owners", "Bloggers", "Artists", "Contractors"];
const holdMs = 1000;
const easeMs = 450;

export function RotatingPhrase() {
  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const id = window.setInterval(() => {
      setAnimate(true);
      setIndex((current) => current + 1);
    }, holdMs);
    return () => window.clearInterval(id);
  }, [reducedMotion]);

  useEffect(() => {
    if (index !== phrases.length) return;
    const id = window.setTimeout(() => {
      setAnimate(false);
      setIndex(0);
    }, easeMs);
    return () => window.clearTimeout(id);
  }, [index]);

  const phrase = phrases[index % phrases.length];
  const track = [...phrases, phrases[0]];

  return (
    <>
      <span aria-hidden="true" className="whitespace-nowrap">
        <span className="relative inline-block align-baseline leading-[1.4]">
          <span className="invisible whitespace-nowrap">{phrases[0]}</span>
          <span className="absolute inset-x-0 top-0 h-[1.4em] overflow-hidden">
            <span
              className={`block ${animate ? "transition-transform ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none" : ""}`}
              style={{
                transform: `translateY(calc(${reducedMotion ? 0 : index} * -1.4em))`,
                transitionDuration: animate ? `${easeMs}ms` : "0ms",
              }}
            >
              {track.map((item, itemIndex) => (
                <span key={`${item}-${itemIndex}`} className="block h-[1.4em]">
                  {item}
                </span>
              ))}
            </span>
          </span>
        </span>
      </span>
      <span className="sr-only" aria-live="polite">
        {phrase}
      </span>
    </>
  );
}
