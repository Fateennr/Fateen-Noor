

import Image from "next/image";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default function AboutSection(){

    const Contents = {
        "title" : "I am Fateen Noor Rafee",
        "description" : `A **Computer Science** graduate from Islamic University of Technology (IUT), passionate about building things to solve problems.
Currently, I'm navigating the transition from Academia to Industry while preparing for the next chapter of my academic journey through Higher Studies.

# A little about my journey:

- **Professional:** Actively exploring Software Engineering and AI-related opportunities where I can contribute, learn, and build impactful solutions.
- **Research:** Primarily focused on **Computer Vision**, with a growing interest in **Mechanistic Interpretability** and understanding the inner workings of intelligent systems.
- **Academic:** Planning to pursue higher studies and deepen my knowledge through research and advanced learning.
- **Personal:** Driven by curiosity, I enjoy exploring challenging problems, experimenting with emerging technologies, and turning ideas into practical implementations.`,
        "profile_image_src" : "/profile_image.png"
};

    return(
                  <section
          id="work"
        className="border-y border-white/10"
      >

        <div className="mx-auto max-w-6xl px-6 py-24">
            <div className="grid items-start gap-12 md:grid-cols-[2fr_1fr] lg:gap-20">
              <div>
                <p className="font-mono text-sm text-neutral-500">
                  01 / ABOUT
                </p>

                <h2 className="mt-4 max-w-3xl text-3xl font-semibold leading-tight md:text-4xl">
                  {Contents.title}
                </h2>

                <div className="mt-8 text-xl max-w-3xl space-y-5 leading-8 text-neutral-400">
<ReactMarkdown
  remarkPlugins={[remarkGfm]}
  components={{
    strong: ({ children }) => (
      <strong className="text-[#BFBFBF] font-semibold">
        {children}
      </strong>
    ),
  }}
>
  {Contents.description}
</ReactMarkdown>
                </div>
              </div>

              <div className="ml-auto w-1/2 max-w-md mt-25">
                <div
                  className="relative aspect-square overflow-hidden rounded-2xl border border-white/10 bg-neutral-900/60"
                >
                  <Image
                    src={Contents.profile_image_src}
                    alt="Fateen Noor Rafee"
                    fill
                    sizes="(max-width: 10px) 50vw, 20vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

        {/* </div> */}

      </section>
    );
}