

export default function ProjectsSection(){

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
    return(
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
    );
}