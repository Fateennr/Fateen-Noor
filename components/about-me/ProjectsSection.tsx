"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

type Snippet = { label: string; language: string; code: string };

type Media =
  | { type: "image"; src: string; alt: string }
  | { type: "video"; src: string; poster?: string }
  | { type: "youtube"; id: string; title?: string };

type Project = {
  title: string;
  description: string;
  technologies: string[];
  details: string;
  highlights: string[];
  snippets?: Snippet[];
  media?: Media[];
  links?: { label: string; href: string }[];
};

// TODO: replace the placeholder details / snippets / video with your real ones.
const PROJECTS: Project[] = [
  {
    title: "MetaHive",
    description:
      "Virtual office collaboration platform with real-time communication, team interaction, integrated messaging and RAG-powered document intelligence.",
    technologies: ["Spring Boot", "Flask", "Next.js", "Docker", "WebRTC", "RAG"],
    details:
      "MetaHive puts a team in a shared virtual office. People move between rooms, start video calls, chat, and ask questions about uploaded documents. A Flask service handles retrieval-augmented answers, while Spring Boot owns auth, rooms and messaging.",
    highlights: [
      "Peer-to-peer video and audio rooms over WebRTC",
      "Document Q&A using a retrieval pipeline with embeddings",
      "Containerised services orchestrated with Docker Compose",
    ],
    snippets: [
      {
        label: "Retrieval step",
        language: "python",
        code: `def answer(question: str, workspace_id: str) -> str:
    chunks = vector_store.search(question, workspace_id, k=5)
    context = "\\n\\n".join(c.text for c in chunks)
    return llm.generate(question=question, context=context)`,
      },
    ],
    media: [
      // { type: "video", src: "https://www.youtube.com/watch?v=-DZj-FH7PyY" },
      { type: "image", src: "/metahive/system-design.png", alt: "MetaHive System Design" },
      { type: "image", src: "/metahive/mainmap.png", alt: "MetaHive virtual office view" },
      // { type: "image", src: "https://github.com/SaidurIUT/metahive_revamp/blob/main/apps/frontend/public/discord_service.png", alt: "MetaHive chat and document Q&A" },
    ],
    links: [{ label: "GitHub", href: "https://github.com/SaidurIUT/metahive" }],
  },
  {
    title: "NewsZen",
    description:
      "Personalized news aggregation and discovery platform with content extraction, normalization, categorization, ranking and a conversational news chatbot.",
    technologies: ["Python", "REST APIs", "Web Scraping", "NLP"],
    details:
      "NewsZen collects articles from many sources, cleans them into one schema, assigns categories, and ranks them for each reader. A chatbot lets readers ask about the day's stories in plain language.",
    highlights: [
      "Extraction and normalization pipeline for inconsistent sources",
      "Topic categorization and per-user ranking",
      "Conversational chatbot over the article index",
    ],
    snippets: [
      {
        label: "Normalizing an article",
        language: "python",
        code: `def normalize(raw: dict) -> Article:
    return Article(
        title=clean(raw["title"]),
        body=extract_main_text(raw["html"]),
        published=parse_date(raw.get("date")),
        category=classify(raw["title"]),
    )`,
      },
    ],
    media: [
      { type: "image", src: "/newszen/newszen-home.png", alt: "NewsZen personalized feed" },
      { type: "image", src: "/newszen/newszen-feed.png", alt: "NewsZen personalized feed" },
      { type: "image", src: "/newszen/newszen-chatbot.jpg", alt: "NewsZen news chatbot" },
    ],
    links: [{ label: "GitHub", href: "https://github.com/your-name/newszen" }],
  },
{
  title: "29 Card Detection",
  description:
    "Computer vision-based game state reconstruction system that detects playing cards from live gameplay footage and extracts structured information about card placements and game progression.",
  technologies: [
    "Python",
    "PyTorch",
    "YOLOv8",
    "DINOv2",
    "FAISS",
    "OpenCV",
    "ByteTrack"
  ],
  details:
    "Reconstructs the progression of a 29-card game from overhead video using YOLO-based card localization, DINOv2 visual embeddings, and FAISS similarity search. OpenCV handles perspective correction, while ByteTrack and temporal voting stabilize card recognition across consecutive frames. The system explores reconstructing tricks, identifying trump cards, determining winners, and calculating team scores through game-rule-based logic.",
  highlights: [
    "Fine-tuned YOLOv8 for 32-class playing card detection, achieving 0.949 mAP@0.5",
    "DINOv2 feature extraction with FAISS-based similarity matching for card recognition",
    "OpenCV perspective transformation for orientation-normalized card representations",
    "ByteTrack-based object tracking and temporal voting for consistent predictions",
    "Rule-based trick evaluation, trump priority, winner detection, and team scoring"
  ],
  snippets: [
    {
      label: "Embedding-based card recognition",
      language: "python",
      code: `import faiss
import numpy as np

def recognize_card(embedding, index, card_labels):
    embedding = np.asarray(
        embedding, dtype=np.float32
    ).reshape(1, -1)

    faiss.normalize_L2(embedding)

    scores, indices = index.search(embedding, 1)

    card = card_labels[indices[0][0]]
    confidence = float(scores[0][0])

    return card, confidence`,
    },
  ],
  media: [

    {
      type: "image",
      src: "/card-detection/trick_1.png",
      alt: "Detected card instances and reconstructed game state"
    },
    {
      type: "image",
      src: "/card-detection/results.png",
      alt: "Playing card detection and recognition using computer vision"
    },
    {
      type: "image",
      src: "/card-detection/card-detection.png",
      alt: "Detected card instances and reconstructed game state"
    },
  ],
  links: [
    {
      label: "GitHub",
      href: "https://github.com/Fateennr/29-Card-Detection-Game"
    }
  ],
},

    {
    title: "Tigerverse",
    description:
      "Data-intensive cricket analytics platform for processing large structured sports datasets and generating match and player insights.",
    technologies: ["Next.js", "Node.js", "MySQL", "Redis", "Docker"],
    details:
      "Tigerverse turns large cricket datasets into match summaries and player insights. Heavy aggregate queries are cached in Redis so dashboards stay fast.",
    highlights: [
      "Aggregate queries over ball-by-ball data",
      "Redis caching for frequently requested stats",
      "Dockerised stack for local and production parity",
    ],
    snippets: [
      {
        label: "Cached player stats",
        language: "ts",
        code: `export async function getPlayerStats(id: string) {
  const key = \`player:\${id}:stats\`;
  const cached = await redis.get(key);
  if (cached) return JSON.parse(cached);

  const [rows] = await db.query(STATS_SQL, [id]);
  await redis.set(key, JSON.stringify(rows), "EX", 3600);
  return rows;
}`,
      },
    ],
    media: [
      { type: "image", src: "/tigerverse/intro.png", alt: "Tigerverse match dashboard" },
      { type: "image", src: "/tigerverse/profile.png", alt: "Tigerverse match dashboard" },
      { type: "image", src: "/tigerverse/archi.png", alt: "Tigerverse match dashboard" },
    ],
    links: [{ label: "GitHub", href: "https://github.com/your-name/tigerverse" }],
  },
];

/* ------------------------------------------------------------------ */
/* Card                                                                */
/* ------------------------------------------------------------------ */

function ProjectCard({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-haspopup="dialog"
      data-card
      className="group flex w-[85%] shrink-0 snap-start flex-col bg-[#0a0a0a]
                 p-7 text-left transition hover:bg-[#111]
                 focus-visible:outline focus-visible:outline-2
                 focus-visible:-outline-offset-2 focus-visible:outline-white/60
                 sm:w-[60%] md:w-[calc((100%-2px)/3)]"
    >
      <div>
        <h3 className="text-xl font-semibold">{project.title}</h3>
        <p className="mt-4 text-sm leading-7 text-neutral-500">
          {project.description}
        </p>
      </div>

      <p className="mt-auto pt-8 font-mono text-xs leading-5 text-neutral-600">
        {project.technologies.join(" · ")}
      </p>

      <span className="mt-4 text-sm text-neutral-400 transition group-hover:text-white">
        View details
      </span>
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* Modal                                                               */
/* ------------------------------------------------------------------ */

function MediaSlide({ item, active }: { item: Media; active: boolean }) {
  if (item.type === "image") {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={item.src}
        alt={item.alt}
        loading="lazy"
        className="h-full w-full object-contain"
      />
    );
  }
  if (item.type === "video") {
    return (
      <video
        className="h-full w-full"
        src={item.src}
        poster={item.poster}
        controls
        preload="metadata"
      />
    );
  }
  // YouTube: only mount the iframe while its slide is showing,
  // so sliding away stops playback.
  return active ? (
    <iframe
      className="h-full w-full"
      src={`https://www.youtube.com/embed/${item.id}`}
      title={item.title ?? "Project video"}
      allow="accelerometer; encrypted-media; picture-in-picture"
      allowFullScreen
    />
  ) : (
    <div className="flex h-full w-full items-center justify-center text-neutral-600">
      Video
    </div>
  );
}

function MediaCarousel({ items }: { items: Media[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  const onScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const next = Math.round(el.scrollLeft / el.clientWidth);
    if (next === index) return;
    setIndex(next);
    // pause any <video> that is no longer in view
    el.querySelectorAll("video").forEach((v) => {
      const slide = v.closest<HTMLElement>("[data-slide]");
      if (slide && Number(slide.dataset.slide) !== next) v.pause();
    });
  };

  const goTo = (i: number) => {
    const el = trackRef.current;
    if (!el) return;
    const target = Math.max(0, Math.min(items.length - 1, i));
    el.scrollTo({ left: target * el.clientWidth, behavior: "smooth" });
  };

  const arrowClass =
    "absolute top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center " +
    "rounded-full border border-white/15 bg-black/60 text-neutral-200 backdrop-blur " +
    "transition hover:bg-white hover:text-black disabled:pointer-events-none disabled:opacity-0";

  return (
    <div
      className="relative"
      role="region"
      aria-roledescription="carousel"
      aria-label="Project media"
    >
      <div
        ref={trackRef}
        onScroll={onScroll}
        className="flex snap-x snap-mandatory overflow-x-auto scroll-smooth
                   rounded-xl border border-white/10 bg-black
                   [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item, i) => (
          <div
            key={i}
            data-slide={i}
            className="aspect-video w-full shrink-0 snap-center"
            aria-label={`${i + 1} of ${items.length}`}
          >
            <MediaSlide item={item} active={i === index} />
          </div>
        ))}
      </div>

      {items.length > 1 && (
        <>
          <button
            type="button"
            onClick={() => goTo(index - 1)}
            disabled={index === 0}
            aria-label="Previous media"
            className={`${arrowClass} left-3`}
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => goTo(index + 1)}
            disabled={index === items.length - 1}
            aria-label="Next media"
            className={`${arrowClass} right-3`}
          >
            →
          </button>

          <div className="mt-3 flex items-center justify-center gap-2">
            {items.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Go to media ${i + 1}`}
                aria-current={i === index}
                className={`h-1.5 rounded-full transition-all ${
                  i === index ? "w-6 bg-white" : "w-1.5 bg-white/25 hover:bg-white/50"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function ProjectModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    closeRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/70
                 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto
                   rounded-t-2xl border border-white/10 bg-[#0a0a0a]
                   p-6 sm:rounded-2xl sm:p-10"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center
                     rounded-full border border-white/10 text-neutral-400
                     transition hover:bg-white/10 hover:text-white"
        >
          ✕
        </button>

        <h3 id="project-modal-title" className="pr-10 text-3xl font-semibold">
          {project.title}
        </h3>

        <p className="mt-2 font-mono text-xs leading-5 text-neutral-500">
          {project.technologies.join(" · ")}
        </p>

        {project.media && project.media.length > 0 && (
          <div className="mt-8">
            <MediaCarousel items={project.media} />
          </div>
        )}

        <p className="mt-8 text-sm leading-7 text-neutral-400">
          {project.details}
        </p>

        <ul className="mt-6 space-y-2 text-sm leading-7 text-neutral-400">
          {project.highlights.map((h) => (
            <li key={h} className="flex gap-3">
              <span className="text-neutral-600">–</span>
              <span>{h}</span>
            </li>
          ))}
        </ul>

        {project.snippets?.map((s) => (
          <div key={s.label} className="mt-8">
            <div className="flex items-center justify-between text-xs text-neutral-500">
              <span>{s.label}</span>
              <span className="font-mono">{s.language}</span>
            </div>
            <pre
              className="mt-2 overflow-x-auto rounded-xl border border-white/10
                         bg-black/60 p-4 font-mono text-xs leading-6 text-neutral-300"
            >
              <code>{s.code}</code>
            </pre>
          </div>
        ))}

        {project.links && project.links.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-3">
            {project.links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/15 px-4 py-2 text-sm
                           text-neutral-300 transition hover:bg-white hover:text-black"
              >
                {l.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

export default function ProjectsSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [active, setActive] = useState<Project | null>(null);

  const updateArrows = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateArrows();
    window.addEventListener("resize", updateArrows);
    return () => window.removeEventListener("resize", updateArrows);
  }, [updateArrows]);

  const scrollByCard = (direction: 1 | -1) => {
    const el = trackRef.current;
    const card = el?.querySelector<HTMLElement>("[data-card]");
    if (!el || !card) return;
    el.scrollBy({ left: direction * (card.offsetWidth + 1), behavior: "smooth" });
  };

  const closeModal = useCallback(() => setActive(null), []);

  return (
    <section
      id="projects"
      className="border-y border-white/10 bg-white/[0.015]"
    >
      <div className="mx-auto max-w-6xl px-6 py-24">
        <div className="mb-14 flex items-end justify-between">
          <div>
            <p className="font-mono text-sm text-neutral-500">03 / PROJECTS</p>
            <h2 className="mt-3 text-4xl font-semibold">Selected work</h2>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              disabled={!canPrev}
              aria-label="Previous projects"
              className="flex h-10 w-10 items-center justify-center rounded-full
                         border border-white/10 text-neutral-300 transition
                         hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-30
                         disabled:hover:bg-transparent"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              disabled={!canNext}
              aria-label="Next projects"
              className="flex h-10 w-10 items-center justify-center rounded-full
                         border border-white/10 text-neutral-300 transition
                         hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-30
                         disabled:hover:bg-transparent"
            >
              →
            </button>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/10">
          <div
            ref={trackRef}
            onScroll={updateArrows}
            className="flex snap-x snap-mandatory gap-px overflow-x-auto scroll-smooth
                       [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {PROJECTS.map((project) => (
              <ProjectCard
                key={project.title}
                project={project}
                onOpen={() => setActive(project)}
              />
            ))}
          </div>
        </div>
      </div>

      {active && <ProjectModal project={active} onClose={closeModal} />}
    </section>
  );
}