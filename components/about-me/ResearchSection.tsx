const RESEARCH_PROJECTS = [
  {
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
    title: "When Retrieved Evidence Disagrees: Improving RAG with Conflict Awareness",
    status: "Work in progress",
    description:
      "A conflict-aware Retrieval-Augmented Generation framework for biomedical question answering using PubMed. It combines Natural Language Inference-based contradiction detection with source-reliability scoring based on publication type and journal credibility to resolve conflicts between an LLM's parametric knowledge and retrieved evidence, improving evidence selection and factual reliability.",
    topics: ["Biomedical QA", "RAG", "NLI", "PubMed"],
    inProgress: true,
  },
    {
    title: "When Retrieved Evidence Disagrees: Improving RAG with Conflict Awareness",
    status: "Work in progress",
    description:
      "A conflict-aware Retrieval-Augmented Generation framework for biomedical question answering using PubMed. It combines Natural Language Inference-based contradiction detection with source-reliability scoring based on publication type and journal credibility to resolve conflicts between an LLM's parametric knowledge and retrieved evidence, improving evidence selection and factual reliability.",
    topics: ["Biomedical QA", "RAG", "NLI", "PubMed"],
    inProgress: true,
  },
];

export default function ResearchSection() {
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

        <div className="grid gap-4">
          {RESEARCH_PROJECTS.map((project, index) => (
            <article
              key={project.title}
              className="research-reveal rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.04] sm:p-7"
              style={{ animationDelay: `${140 + index * 140}ms` }}
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <h3 className="max-w-3xl text-xl font-semibold leading-snug text-neutral-100 md:text-2xl">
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
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
