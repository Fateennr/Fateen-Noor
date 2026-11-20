

export default function HeroSection(){
    return(
        <div>
            <p className="mb-6 font-mono text-sm text-neutral-500">
              SOFTWARE ENGINEER · AI · SYSTEMS
            </p>

            <h1 className="max-w-4xl text-5xl font-bold
                           leading-[1.05] tracking-tight
                           md:text-7xl">

              I build software that{" "}
              <span className="text-neutral-500">
                solves real problems.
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
    );
}