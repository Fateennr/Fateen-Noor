"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChromaticImage } from "@/components/ui/chromatic-image";
import BackgroundEffect from "@/components/animations/BackgroundEffect";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/about-me/HeroSection";
import AboutSection from "@/components/about-me/AboutSection";
import ExperienceSection from "@/components/about-me/ExperienceSection";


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

export default function AboutMePage() {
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


    <main className="min-h-screen bg-[#101010] text-white">

      <Navbar/>

      {/* ================= HERO ================= */}

      <div className="relative isolate">
        <BackgroundEffect scope="container" />

        <section className="mx-auto flex min-h-[90vh] max-w-6xl flex-col justify-center px-6 pb-28 pt-24">

            {/* //       <ChromaticImage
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
          

        <HeroSection/>

        <div className="grid gap-16 md:grid-cols-[1.4fr_0.6fr]
                        md:items-end">




          {/* GitHub profile */}

          {/* <div className="border-l border-white/10 pl-8">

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

          */}
        </div> 

        </section>
      </div>


      {/* ================= ABOUT ================= */}

        <AboutSection/>


      {/* ================= EXPERIENCE ================= */}

      <ExperienceSection/>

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

      {/* <section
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

      </section> */}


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
            href="https://www.linkedin.com/in/fateen-noor-33b25627b/"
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
            {/* Built with Next.js */}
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
