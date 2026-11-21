"use client";

import { useEffect, useRef, useState } from "react";

const RESEARCH_PROJECTS = [
  {
    id:1,
    title:
      "Discriminative Prompt Rerouting and Query Prototype Refinement on Calibrated Prototype in Frozen Few-Shot Class Incremental Learning",
    status: "Proposed · 2026",
    description:
      "We propose finite-shot prototype estimation as the dominant recoverable error source in frozen few-shot class-incremental learning, complemented by a transductive correction for unlabeled query settings.",
    topics: [
      "Few-shot learning",
      "Class-incremental learning",
      "Prototype refinement",
      "Transductive inference",
    ],
    inProgress: false,
  },
  {
    id:2,
    title: "When Retrieved Evidence Disagrees: Improving RAG with Conflict Awareness",
    status: "Work in progress",
    description:
      "A conflict-aware Retrieval-Augmented Generation framework for biomedical question answering using PubMed. It combines Natural Language Inference-based contradiction detection with source-reliability scoring based on publication type and journal credibility to resolve conflicts between an LLM's parametric knowledge and retrieved evidence, improving evidence selection and factual reliability.",
    topics: ["Biomedical QA", "RAG", "NLI", "PubMed"],
    inProgress: true,
  },
//     {
//     id:3,

//     title: "When Retrieved Evidence Disagrees: Improving RAG with Conflict Awareness",
//     status: "Work in progress",
//     description:
//       "A conflict-aware Retrieval-Augmented Generation framework for biomedical question answering using PubMed. It combines Natural Language Inference-based contradiction detection with source-reliability scoring based on publication type and journal credibility to resolve conflicts between an LLM's parametric knowledge and retrieved evidence, improving evidence selection and factual reliability.",
//     topics: ["Biomedical QA", "RAG", "NLI", "PubMed"],
//     inProgress: true,
//   },
];

export default function ResearchSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);
  const activeCardRef = useRef<HTMLButtonElement>(null);
  const hasMountedRef = useRef(false);

  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }

    const viewport = carouselRef.current;
    const card = activeCardRef.current;
    if (!viewport || !card) return;

    const viewportBounds = viewport.getBoundingClientRect();
    const cardBounds = card.getBoundingClientRect();
    const cardTop = cardBounds.top - viewportBounds.top + viewport.scrollTop;
    const cardBottom = cardTop + card.offsetHeight;
    let scrollTop = viewport.scrollTop;

    if (cardTop < scrollTop) {
      scrollTop = cardTop - 12;
    } else if (cardBottom > scrollTop + viewport.clientHeight) {
      scrollTop = cardBottom - viewport.clientHeight + 12;
    }

    viewport.scrollTo({
      top: scrollTop,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  }, [activeIndex]);

  const changeActive = (direction: number) => {
    setActiveIndex(
      (current) =>
        (current + direction + RESEARCH_PROJECTS.length) %
        RESEARCH_PROJECTS.length,
    );
  };

  return (
    <section
      id="research"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24"
    >
      <style>{`
        @keyframes research-rise {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes research-status-pulse {
          50% { opacity: 0.45; }
        }
        .research-reveal {
          animation: research-rise 700ms cubic-bezier(0.16, 1, 0.3, 1) both;
        }
        .research-status-pulse {
          animation: research-status-pulse 1.8s ease-in-out infinite;
        }
        .research-scrollbar-hidden {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
        .research-scrollbar-hidden::-webkit-scrollbar {
          display: none;
        }
        @media (prefers-reduced-motion: reduce) {
          .research-reveal,
          .research-status-pulse { animation: none; }
        }
      `}</style>

      <div className="grid gap-8 md:grid-cols-[0.35fr_1fr] md:gap-12">
        <div className="research-reveal" style={{ animationDelay: "40ms" }}>
          <p className="font-mono text-sm text-neutral-500">04 / RESEARCH</p>
          <h2 className="mt-3 text-3xl font-semibold md:text-4xl">
            Research &amp; ongoing work
          </h2>
        </div>

        <div>
          <div className="mb-3 flex items-center justify-between">
            <p className="font-mono text-xs tracking-widest text-neutral-500">
              SELECTED RESEARCH
            </p>
            <div className="flex items-center gap-3">
              <span
                aria-live="polite"
                className="font-mono text-xs tabular-nums text-neutral-500"
              >
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(RESEARCH_PROJECTS.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                aria-label="Previous research project"
                onClick={() => changeActive(-1)}
                className="rounded-full border border-white/10 p-2 text-neutral-300 transition hover:border-white/25 hover:bg-white/[0.06] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <svg
                  aria-hidden="true"
                  className="size-4 rotate-180"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M5 12h14m-6-6 6 6-6 6"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                  />
                </svg>
              </button>
              <button
                type="button"
                aria-label="Next research project"
                onClick={() => changeActive(1)}
                className="rounded-full border border-white/10 p-2 text-neutral-300 transition hover:border-white/25 hover:bg-white/[0.06] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <svg
                  aria-hidden="true"
                  className="size-4"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M5 12h14m-6-6 6 6-6 6"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                  />
                </svg>
              </button>
            </div>
          </div>

          <div
            ref={carouselRef}
            className="research-scrollbar-hidden max-h-[min(70vh,38rem)] space-y-3 overflow-y-auto overscroll-contain px-2 py-3"
          >
          {RESEARCH_PROJECTS.map((project, index) => (
            <button
              key={project.id}
              ref={index === activeIndex ? activeCardRef : undefined}
              type="button"
              aria-pressed={index === activeIndex}
              aria-expanded={index === activeIndex}
              onClick={() => setActiveIndex(index)}
              className={`research-reveal w-full rounded-2xl border text-left transition-all duration-500 hover:border-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                index === activeIndex
                  ? "scale-100 border-white/20 bg-white/[0.05] p-5 opacity-100 shadow-[0_12px_40px_rgba(0,0,0,0.2)] sm:p-7"
                  : "scale-[0.96] border-white/10 bg-white/[0.02] p-4 opacity-60 hover:opacity-85 sm:p-5"
              }`}
              style={{ animationDelay: `${140 + index * 100}ms` }}
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <h3
                  className={`max-w-3xl font-semibold leading-snug text-neutral-100 ${
                    index === activeIndex
                      ? "text-xl md:text-2xl"
                      : "text-base md:text-lg"
                  }`}
                >
                  {project.title}
                </h3>
                <span
                  className={`inline-flex w-fit shrink-0 items-center gap-2 rounded-full px-3 py-1 font-mono text-xs ${
                    project.inProgress
                      ? "bg-yellow-400 text-black"
                      : "bg-teal-400 text-black"
                  }`}
                >
                  {project.inProgress && (
                    <span
                      aria-hidden="true"
                      className="research-status-pulse size-1.5 rounded-full bg-black"
                    />
                  )}
                  {project.status}
                </span>
              </div>

              {index === activeIndex && (
                <div className="research-reveal">
                  <p className="mt-5 max-w-3xl text-sm leading-7 text-neutral-400 sm:text-base">
                    {project.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.topics.map((topic) => (
                      <span
                        key={topic}
                        className="rounded-full border border-white/10 px-3 py-1 text-xs text-neutral-400"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </button>
          ))}
          </div>
        </div>
      </div>
    </section>
  );
}
