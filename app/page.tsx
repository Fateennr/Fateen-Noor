"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChromaticImage } from "@/components/ui/chromatic-image";

type GithubUser = {
  login: string;
  name: string;
  avatar_url: string;
  bio: string | null;
  html_url: string;
  followers: number;
  following: number;
  public_repos: number;
  location: string | null;
};

type GithubRepo = {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  topics?: string[];
  fork: boolean;
};

export default function HomePage() {
  const [githubUser, setGithubUser] =
    useState<GithubUser | null>(null);

  const [repositories, setRepositories] =
    useState<GithubRepo[]>([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadGithub() {
      try {
        const [userResponse, repoResponse] =
          await Promise.all([
            fetch(
              "https://api.github.com/users/Fateennr"
            ),
            fetch(
              "https://api.github.com/users/Fateennr/repos?per_page=100&sort=updated"
            ),
          ]);

        if (!userResponse.ok || !repoResponse.ok) {
          throw new Error("GitHub API request failed");
        }

        const user = await userResponse.json();
        const repos = await repoResponse.json();

        setGithubUser(user);

        // Remove forks and keep the most recently updated
        // original repositories.
        const originalRepos = repos
          .filter((repo: GithubRepo) => !repo.fork)
          .slice(0, 6);

        setRepositories(originalRepos);
      } catch (error) {
        console.error("Failed to load GitHub:", error);
      } finally {
        setLoading(false);
      }
    }

    loadGithub();
  }, []);

  return (


    <main className="min-h-screen bg-[#0a0a0a] text-white">

      {/* ================= NAVBAR ================= */}

      <nav className="sticky top-0 z-50 border-b
                      border-white/10 bg-[#0a0a0a]/90
                      backdrop-blur">

        <div className="mx-auto flex max-w-6xl
                        items-center justify-between
                        px-6 py-5">

          <Link
            href="/"
            className="text-lg font-semibold tracking-tight"
          >
            Fateen<span className="text-neutral-500">.</span>
          </Link>

          <div className="hidden gap-7 text-sm text-neutral-400
                          md:flex">

            <a href="#work" className="hover:text-white">
              Work
            </a>

            <a href="#projects" className="hover:text-white">
              Projects
            </a>

            <a href="#research" className="hover:text-white">
              Research
            </a>

            <Link
              href="/vlogs"
              className="hover:text-white"
            >
              Vlogs
            </Link>

            <a
              href="https://github.com/Fateennr"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              GitHub
            </a>

          </div>

          <a
            href="#contact"
            className="rounded-full border border-white/20
                       px-4 py-2 text-sm
                       hover:bg-white hover:text-black"
          >
            Let's talk
          </a>

        </div>

      </nav>


      {/* ================= HERO ================= */}

      <section className="mx-auto max-w-6xl px-6 pb-28 pt-24">

        {/* <ChromaticImage
          src="https://upload.wikimedia.org/wikipedia/commons/1/11/Test-Logo.svg"
          alt="Two people collaborating in a blue-lit office"
          backgroundColor="#081d3b"
          zoom={0.1}
          displacement={0.03}
          chromaticShift={0.012}
          tilt={0.12}
          className="min-h-[38rem] w-full md:aspect-[16/9] md:min-h-0"
        >
            Hello world
        </ChromaticImage> */}

        <div className="grid gap-16 md:grid-cols-[1.4fr_0.6fr]
                        md:items-end">

          <div>

            <p className="mb-6 font-mono text-sm text-neutral-500">
              SOFTWARE ENGINEER · AI · SYSTEMS
            </p>

            <h1 className="max-w-4xl text-5xl font-bold
                           leading-[1.05] tracking-tight
                           md:text-7xl">

              I build software that
              <span className="text-neutral-500">
                {" "}solves real problems.
              </span>

            </h1>

            <p className="mt-8 max-w-2xl text-lg
                          leading-8 text-neutral-400">

              I'm Fateen Noor Rafee, a software engineer
              interested in backend systems, distributed
              applications, and AI-powered products.

            </p>

            <div className="mt-10 flex flex-wrap gap-4">

              <a
                href="#projects"
                className="rounded-full bg-white px-6 py-3
                           text-sm font-semibold text-black
                           hover:bg-neutral-200"
              >
                View my work
              </a>

              <a
                href="https://github.com/Fateennr"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/15
                           px-6 py-3 text-sm
                           hover:bg-white/5"
              >
                GitHub ↗
              </a>

              <a
                href="https://www.linkedin.com/in/fateen"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/15
                           px-6 py-3 text-sm
                           hover:bg-white/5"
              >
                LinkedIn ↗
              </a>

            </div>

          </div>


          {/* GitHub profile */}

          <div className="border-l border-white/10 pl-8">

            {githubUser && (
              <>
                <img
                  src={githubUser.avatar_url}
                  alt={githubUser.name}
                  className="mb-5 h-20 w-20 rounded-full
                             border border-white/10"
                />

                <p className="font-medium">
                  @{githubUser.login}
                </p>

                <p className="mt-2 text-sm leading-6
                              text-neutral-500">
                  {githubUser.bio ||
                    "Software developer building things on the web."}
                </p>

                <div className="mt-6 flex gap-6 text-sm">

                  <div>
                    <p className="font-semibold">
                      {githubUser.public_repos}
                    </p>
                    <p className="text-neutral-500">
                      repositories
                    </p>
                  </div>

                  <div>
                    <p className="font-semibold">
                      {githubUser.followers}
                    </p>
                    <p className="text-neutral-500">
                      followers
                    </p>
                  </div>

                </div>
              </>
            )}

          </div>

        </div>

      </section>


      {/* ================= ABOUT ================= */}

      <section
        id="work"
        className="border-y border-white/10"
      >

        <div className="mx-auto max-w-6xl px-6 py-24">

          <div className="grid gap-12 md:grid-cols-[0.35fr_1fr]">

            <p className="font-mono text-sm text-neutral-500">
              01 / ABOUT
            </p>

            <div>

              <h2 className="max-w-3xl text-3xl font-semibold
                             leading-tight md:text-4xl">

                Software engineer focused on building
                useful, reliable systems.

              </h2>

              <div className="mt-8 max-w-3xl space-y-5
                              text-neutral-400 leading-8">

                <p>
                  My work sits at the intersection of backend
                  engineering, distributed systems and
                  applied AI.
                </p>

                <p>
                  I've worked on real-world software used by
                  thousands of users, built full-stack products
                  from the ground up, and experimented with
                  retrieval-augmented generation and local
                  language models.
                </p>

                <p>
                  I enjoy understanding how systems work
                  underneath the abstractions — from databases
                  and APIs to concurrency, networking and
                  model inference.
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ================= EXPERIENCE ================= */}

      <section className="mx-auto max-w-6xl px-6 py-24">

        <div className="grid gap-12 md:grid-cols-[0.35fr_1fr]">

          <p className="font-mono text-sm text-neutral-500">
            02 / EXPERIENCE
          </p>

          <div className="space-y-12">

            {/* Star Innovative */}

            <div className="border-b border-white/10 pb-10">

              <div className="flex flex-col justify-between
                              gap-2 md:flex-row">

                <div>
                  <h3 className="text-xl font-semibold">
                    Software Developer
                  </h3>

                  <p className="mt-1 text-neutral-500">
                    Star Innovative Technologies Inc.
                  </p>
                </div>

                <p className="font-mono text-sm text-neutral-500">
                  Jan 2025 — Apr 2026
                </p>

              </div>

              <ul className="mt-6 space-y-3 text-sm
                             leading-7 text-neutral-400">

                <li>
                  → Engineered a real-time emergency response
                  platform serving 10,000+ active users across
                  6 police stations.
                </li>

                <li>
                  → Worked with 500+ verified officers and
                  conducted field sessions with 100+ officers
                  to gather product feedback.
                </li>

                <li>
                  → Developed a CRM system for 200+ users,
                  reducing manual workload by 60%.
                </li>

              </ul>

            </div>


            {/* DataAnnotation */}

            <div>

              <div className="flex flex-col justify-between
                              gap-2 md:flex-row">

                <div>
                  <h3 className="text-xl font-semibold">
                    Freelance Data Annotator
                  </h3>

                  <p className="mt-1 text-neutral-500">
                    DataAnnotation.tech
                  </p>
                </div>

                <p className="font-mono text-sm text-neutral-500">
                  Feb 2024 — Aug 2024
                </p>

              </div>

              <p className="mt-6 max-w-3xl text-sm
                            leading-7 text-neutral-400">

                Evaluated and annotated code generated by
                large language models, identifying bugs,
                edge cases and inefficiencies across
                diverse programming problems.

              </p>

            </div>

          </div>

        </div>

      </section>


      {/* ================= PROJECTS ================= */}

      <section
        id="projects"
        className="border-y border-white/10 bg-white/[0.015]"
      >

        <div className="mx-auto max-w-6xl px-6 py-24">

          <div className="mb-14 flex items-end justify-between">

            <div>
              <p className="font-mono text-sm text-neutral-500">
                03 / PROJECTS
              </p>

              <h2 className="mt-3 text-4xl font-semibold">
                Selected work
              </h2>
            </div>

          </div>


          <div className="grid gap-px overflow-hidden
                          rounded-2xl border border-white/10
                          bg-white/10 md:grid-cols-3">

            <ProjectCard
              title="MetaHive"
              description="Virtual office collaboration platform with real-time communication, team interaction, integrated messaging and RAG-powered document intelligence."
              technologies="Spring Boot · Flask · Next.js · Docker · WebRTC · RAG"
            />

            <ProjectCard
              title="NewsZen"
              description="Personalized news aggregation and discovery platform with content extraction, normalization, categorization, ranking and a conversational news chatbot."
              technologies="Python · REST APIs · Web Scraping · NLP"
            />

            <ProjectCard
              title="Tigerverse"
              description="Data-intensive cricket analytics platform for processing large structured sports datasets and generating match and player insights."
              technologies="Next.js · Node.js · MySQL · Redis · Docker"
            />

          </div>

        </div>

      </section>


      {/* ================= RESEARCH ================= */}

      <section
        id="research"
        className="mx-auto max-w-6xl px-6 py-24"
      >

        <div className="grid gap-12 md:grid-cols-[0.35fr_1fr]">

          <p className="font-mono text-sm text-neutral-500">
            04 / RESEARCH
          </p>

          <div>

            <h2 className="text-3xl font-semibold md:text-4xl">
              Biomedical RAG
            </h2>

            <p className="mt-2 text-neutral-500">
              Knowledge Conflict Resolution System
            </p>

            <p className="mt-8 max-w-3xl leading-8
                          text-neutral-400">

              Developing a biomedical Retrieval-Augmented
              Generation system designed to resolve conflicts
              between model parametric knowledge and retrieved
              clinical evidence.

            </p>

            <div className="mt-8 flex flex-wrap gap-2">

              {[
                "Python",
                "PyTorch",
                "Hugging Face",
                "RAG",
                "NLI",
                "PubMed",
              ].map((technology) => (
                <span
                  key={technology}
                  className="rounded-full border
                             border-white/10 px-3 py-1
                             text-xs text-neutral-400"
                >
                  {technology}
                </span>
              ))}

            </div>

          </div>

        </div>

      </section>


      {/* ================= GITHUB ================= */}

      <section className="border-y border-white/10">

        <div className="mx-auto max-w-6xl px-6 py-24">

          <div className="mb-12 flex items-end justify-between">

            <div>
              <p className="font-mono text-sm text-neutral-500">
                05 / GITHUB
              </p>

              <h2 className="mt-3 text-4xl font-semibold">
                Recent repositories
              </h2>
            </div>

            <a
              href="https://github.com/Fateennr"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden text-sm text-neutral-400
                         hover:text-white md:block"
            >
              View GitHub →
            </a>

          </div>


          {loading ? (

            <div className="py-12 text-neutral-500">
              Loading repositories...
            </div>

          ) : (

            <div className="grid gap-4 md:grid-cols-2">

              {repositories.map((repo) => (

                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-xl border
                             border-white/10 p-6
                             hover:border-white/30"
                >

                  <div className="flex items-start
                                  justify-between">

                    <h3 className="font-semibold
                                   group-hover:text-neutral-300">
                      {repo.name}
                    </h3>

                    <span className="text-neutral-600">
                      ↗
                    </span>

                  </div>

                  <p className="mt-3 min-h-12 text-sm
                                leading-6 text-neutral-500">
                    {repo.description ||
                      "No description provided."}
                  </p>

                  <div className="mt-6 flex items-center
                                  gap-5 text-xs
                                  text-neutral-500">

                    {repo.language && (
                      <span>
                        {repo.language}
                      </span>
                    )}

                    <span>
                      ★ {repo.stargazers_count}
                    </span>

                    <span>
                      Forks {repo.forks_count}
                    </span>

                  </div>

                </a>

              ))}

            </div>

          )}

        </div>

      </section>


      {/* ================= ACHIEVEMENTS ================= */}

      <section className="mx-auto max-w-6xl px-6 py-24">

        <div className="grid gap-12 md:grid-cols-[0.35fr_1fr]">

          <p className="font-mono text-sm text-neutral-500">
            06 / RECOGNITION
          </p>

          <div className="grid gap-4 md:grid-cols-3">

            <Achievement
              title="Best Nominated Project"
              subtitle="National Career Fair 2026"
            />

            <Achievement
              title="Top 10"
              subtitle="BUET CSE Fest Hackathon 2024"
            />

            <Achievement
              title="Finalist"
              subtitle="IUTCS OpenAPI Hackathon 2024"
            />

          </div>

        </div>

      </section>


      {/* ================= VLOGS ================= */}

      <section
        className="border-y border-white/10 bg-white/[0.015]"
      >

        <div className="mx-auto max-w-6xl px-6 py-20">

          <div className="flex flex-col justify-between gap-6
                          md:flex-row md:items-center">

            <div>

              <p className="font-mono text-sm text-neutral-500">
                07 / WRITING
              </p>

              <h2 className="mt-3 text-3xl font-semibold">
                Building in public
              </h2>

              <p className="mt-3 max-w-xl text-neutral-500">
                Notes, experiments, technical deep dives and
                things I learn while building.
              </p>

            </div>

            <Link
              href="/vlogs"
              className="w-fit rounded-full border
                         border-white/20 px-5 py-3
                         text-sm hover:bg-white
                         hover:text-black"
            >
              Read the vlogs →
            </Link>

          </div>

        </div>

      </section>


      {/* ================= CONTACT ================= */}

      <section
        id="contact"
        className="mx-auto max-w-6xl px-6 py-32"
      >

        <p className="font-mono text-sm text-neutral-500">
          08 / CONTACT
        </p>

        <h2 className="mt-5 max-w-3xl text-4xl font-semibold
                       leading-tight md:text-6xl">

          Have an interesting problem?
          <span className="text-neutral-600">
            {" "}Let's talk.
          </span>

        </h2>

        <div className="mt-10 flex flex-wrap gap-4">

          <a
            href="mailto:fatinnurrafi@gmail.com"
            className="rounded-full bg-white px-6 py-3
                       text-sm font-semibold text-black"
          >
            fatinnurrafi@gmail.com
          </a>

          <a
            href="https://www.linkedin.com/in/fateen"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-white/15
                       px-6 py-3 text-sm"
          >
            LinkedIn ↗
          </a>

          <a
            href="https://github.com/Fateennr"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-white/15
                       px-6 py-3 text-sm"
          >
            GitHub ↗
          </a>

        </div>

      </section>


      {/* ================= FOOTER ================= */}

      <footer className="border-t border-white/10">

        <div className="mx-auto flex max-w-6xl
                        justify-between px-6 py-8
                        text-xs text-neutral-600">

          <span>
            © {new Date().getFullYear()} Fateen Noor Rafee
          </span>

          <span>
            Built with Next.js
          </span>

        </div>

      </footer>

    </main>
  );
}


/* ========================================================= */
/* COMPONENTS                                                 */
/* ========================================================= */

function ProjectCard({
  title,
  description,
  technologies,
}: {
  title: string;
  description: string;
  technologies: string;
}) {
  return (
    <div
      className="bg-[#0a0a0a] p-7
                 transition hover:bg-[#111]"
    >

      <div className="flex h-full flex-col">

        <div>

          <h3 className="text-xl font-semibold">
            {title}
          </h3>

          <p className="mt-4 text-sm leading-7
                        text-neutral-500">
            {description}
          </p>

        </div>

        <p className="mt-auto pt-8 font-mono text-xs
                      leading-5 text-neutral-600">
          {technologies}
        </p>

      </div>

    </div>
  );
}


function Achievement({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <div className="rounded-xl border border-white/10 p-6">

      <p className="text-lg font-semibold">
        {title}
      </p>

      <p className="mt-2 text-sm leading-6 text-neutral-500">
        {subtitle}
      </p>

    </div>
  );
}
