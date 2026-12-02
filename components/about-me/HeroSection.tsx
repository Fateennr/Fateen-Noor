"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Keyboard from "@/components/animations/Keyboard";

const InfoList = {
  tags: "SOFTWARE ENGINEER · COMPUTER VISION",
  heading: "Turning curiosities into creative ideas.",
  // index where the grey part of the heading starts
  headingDimFrom: "Turning curiosities into ".length,
  smallDescription: "Scroll down ↓",
};

// lines are typed in this order
const LINES = [InfoList.tags, InfoList.heading];



// colour of characters that haven't been typed yet (Monkeytype style "ghost" text)
const PENDING = "text-neutral-800";

// the typing caret
const CARET_COLOR = "bg-amber-300";
const KEEP_CARET_WHEN_DONE = true; // keeping it blinking after the last letter

const RESTART_DELAY = 4000;

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

// which physical key should light up for a character
function keyFor(ch: string): string | null {
  if (ch === " ") return "space";
  if (/[a-z]/i.test(ch)) return ch.toLowerCase();
  return null; // "·", "." etc. have no key on this keyboard
}

/* ------------------------------------------------------------------ */
/* text that is "typed" character by character                         */
/* ------------------------------------------------------------------ */

function TypedText({
  text,
  count,
  register,
  finalClass,
}: {
  text: string;
  count: number; // how many characters are typed so far
  register: (i: number, el: HTMLElement | null) => void;
  finalClass: (i: number) => string; // style a character gets once typed
}) {
  const words = text.split(" ");
  let offset = 0;

  const charClass = (i: number) =>
    `transition-colors duration-150 ${i < count ? finalClass(i) : PENDING}`;

  return (
    <span aria-hidden>
      {words.map((word, wi) => {
        const start = offset;
        offset += word.length + 1;
        const spaceIndex = start + word.length;

        return (
          <span key={wi}>
            {/* words are kept together so lines only wrap at spaces */}
            <span className="inline-block whitespace-nowrap">
              {[...word].map((ch, ci) => {
                const i = start + ci;
                return (
                  <span
                    key={ci}
                    ref={(el) => register(i, el)}
                    className={charClass(i)}
                  >
                    {ch}
                  </span>
                );
              })}
            </span>
            {wi < words.length - 1 && (
              <span ref={(el) => register(spaceIndex, el)} className={charClass(spaceIndex)}>
                {" "}
              </span>
            )}
          </span>
        );
      })}
    </span>
  );
}

    function useTypeSequence(lines: string[]) {
        const [counts, setCounts] = useState<number[]>(() => lines.map(() => 0));
        const [active, setActive] = useState<string | null>(null);
        const [typing, setTyping] = useState(false);

        useEffect(() => {
            // reduced motion: show everything instantly
            if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            setCounts(lines.map((l) => l.length));
            return;
            }

            let cancelled = false;
            setCounts(lines.map(() => 0));

            (async () => {
            while (!cancelled) {
                // reset: everything ghosted, caret back at the start
                setCounts(lines.map(() => 0));
                setTyping(false);

                await sleep(1000); // caret blinks at the start, waiting for the first key
                if (cancelled) return;
                setTyping(true);

                for (let li = 0; li < lines.length; li++) {
                const line = lines[li];

                for (let i = 0; i < line.length; i++) {
                    if (cancelled) return;

                    setActive(keyFor(line[i]));
                    setCounts((prev) => prev.map((c, idx) => (idx === li ? i + 1 : c)));
                    await sleep(55 + Math.random() * 55); // key held down

                    setActive(null);
                    await sleep(15 + Math.random() * 35); // gap before next key
                }

                await sleep(350); // pause before the next line starts
                }

                setTyping(false);
                await sleep(RESTART_DELAY); // hold the finished text, then restart
            }
            })();

            return () => {
            cancelled = true;
            };
        }, [lines]);

        return { counts, active, typing };
        }



/* ------------------------------------------------------------------ */
/* hero                                                                */
/* ------------------------------------------------------------------ */

type CaretPos = { x: number; y: number; h: number; w: number };

export default function HeroSection() {
  const { counts, active, typing } = useTypeSequence(LINES);

  const rootRef = useRef<HTMLDivElement>(null);
  const charRefs = useRef<(HTMLElement | null)[][]>(LINES.map(() => []));
  const [caret, setCaret] = useState<CaretPos | null>(null);

  // which line currently owns the caret (null once everything is typed)
  const current =
    counts[0] < LINES[0].length
      ? 0
      : counts[1] < LINES[1].length
      ? 1
      : null;

  const register = (line: number) => (i: number, el: HTMLElement | null) => {
    if (el) charRefs.current[line][i] = el;
  };

  // measure where the caret should be: before the next character to type,
  // or after the last character once a line (or everything) is finished
  const measure = useCallback(() => {
    const root = rootRef.current;
    if (!root) return;

    const line = current ?? LINES.length - 1;
    const len = LINES[line].length;
    const count = counts[line];
    const chars = charRefs.current[line];

    const atEnd = count >= len;
    const el = atEnd ? chars[len - 1] : chars[count];
    if (!el) return;

    const rootRect = root.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    const h = r.height * 0.85;

    setCaret({
      x: (atEnd ? r.right : r.left) - rootRect.left,
      y: r.top - rootRect.top + r.height * 0.075,
      h,
      w: Math.max(2, Math.round(r.height * 0.055)),
    });
  }, [current, counts]);

  // always call the freshest measure from observers/listeners
  const measureRef = useRef(measure);
  measureRef.current = measure;

  useEffect(() => {
    measure();
  }, [measure]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const ro = new ResizeObserver(() => measureRef.current());
    ro.observe(root);
    document.fonts?.ready.then(() => measureRef.current());
    return () => ro.disconnect();
  }, []);

  const showCaret = caret && (current !== null || KEEP_CARET_WHEN_DONE);

  // staggered fade-up helper
  const rise = (delay: number) => ({
    animation: `hero-rise 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s both`,
  });

  return (
            <section className="mx-auto flex min-h-[90vh] max-w-6xl flex-col justify-center px-6 pb-28 pt-24">

    <div
      ref={rootRef}
      className="relative -translate-y-6"
      // the fade-up animation moves the text, so re-measure when it ends
      onAnimationEnd={() => measureRef.current()}
    >
      <style>{`
        @keyframes hero-rise {
          from { opacity: 0; transform: translateY(18px); filter: blur(6px); }
          to   { opacity: 1; transform: translateY(0);    filter: blur(0); }
        }
        @keyframes hero-blink {
          0%, 49%   { opacity: 1; }
          50%, 100% { opacity: 0; }
        }
        .hero-caret { animation: hero-blink 1s steps(1) infinite; }
        @media (prefers-reduced-motion: reduce) {
          .hero-caret { animation: none; }
        }
      `}</style>

      {/* the one caret that glides between characters */}
      {showCaret && (
        <div
          aria-hidden
          className="pointer-events-none absolute left-0 top-0 z-10
                     transition-[transform,height,width] duration-100 ease-out"
          style={{
            transform: `translate(${caret.x}px, ${caret.y}px)`,
            height: caret.h,
            width: caret.w,
          }}
        >
          <div
            className={`h-full w-full rounded-full ${CARET_COLOR}
                        shadow-[0_0_12px_currentColor]
                        ${typing ? "" : "hero-caret"}`}
          />
        </div>
      )}

      <div className="flex flex-col gap-6 md:gap-12 lg:flex-row lg:items-start lg:justify-between">
        <div className="min-w-0 flex-1">
          <p
            aria-label={InfoList.tags}
            className="mb-4 font-mono text-xs sm:text-sm md:mb-6 md:text-base"
            style={rise(0)}
          >
            <TypedText
              text={InfoList.tags}
              count={counts[0]}
              register={register(0)}
              finalClass={() => "text-neutral-500"}
            />
          </p>

          <h1
            aria-label={InfoList.heading}
            className="max-w-4xl text-4xl font-bold leading-[1.05]
                       tracking-tight sm:text-5xl md:text-7xl"
            style={rise(0.12)}
          >
            <TypedText
              text={InfoList.heading}
              count={counts[1]}
              register={register(1)}
              finalClass={(i) =>
                i >= InfoList.headingDimFrom ? "text-neutral-500" : ""
              }
            />
          </h1>

          <p
            className="mt-6 max-w-2xl text-base leading-7 text-neutral-400
                       md:mt-8 md:text-xl md:leading-8"
            style={rise(0.24)}
          >
            {InfoList.smallDescription}
          </p>
        </div>

        <div className="max-w-full flex-none" style={rise(0.4)}>
          {Keyboard(active ?? "")}
        </div>
      </div>
    </div>
            </section>

  );
}
