

import Image from "next/image";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import githubLogo from "@/components/github.svg";

type ProfileName = "GitHub" | "Codeforces" | "LeetCode" | "Kaggle" | "Monkeytype";

const PROFILE_PATHS: Record<ProfileName, string> = {
    GitHub:
    "M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8",
  Codeforces:
    "M4.5 7.5C5.328 7.5 6 8.172 6 9v10.5c0 .828-.672 1.5-1.5 1.5h-3C.673 21 0 20.328 0 19.5V9c0-.828.673-1.5 1.5-1.5h3zm9-4.5c.828 0 1.5.672 1.5 1.5v15c0 .828-.672 1.5-1.5 1.5h-3c-.827 0-1.5-.672-1.5-1.5v-15c0-.828.673-1.5 1.5-1.5h3zm9 7.5c.828 0 1.5.672 1.5 1.5v7.5c0 .828-.672 1.5-1.5 1.5h-3c-.828 0-1.5-.672-1.5-1.5V12c0-.828.672-1.5 1.5-1.5h3z",
  LeetCode:
    "M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z",
  Kaggle:
    "M.1025 7.3475c-.0681 0-.1022.0341-.1022.102v6.752c0 .0681.034.1022.1022.1022h.7049c.068 0 .1022-.034.1022-.1023v-1.481l.4187-.3985 1.5016 1.91c.041.0477.0884.0716.143.0716h.9091c.0476 0 .0748-.0135.0817-.0407.0135-.041.0066-.075-.0206-.1023l-1.9816-2.4618 1.9002-1.8384c.0204-.0205.0237-.051.01-.092-.0137-.0339-.0408-.051-.0816-.051h-.9398c-.0477 0-.0953.024-.143.0716L.9096 11.607V7.4496c0-.0679-.0342-.102-.1022-.102zm18.0417 0c-.068 0-.102.0341-.102.102v6.752c0 .0681.034.102.102.102h.705c.068 0 .102-.034.102-.102v-6.752c0-.068-.034-.102-.102-.102zM5.961 9.6254c-.5653 0-1.11.1806-1.6343.5415-.0545.0545-.0648.102-.0307.143l.3676.5208c.0272.0477.0717.0545.133.0204.3948-.2722.783-.4086 1.1644-.4086.2927 0 .5158.0886.669.2656.1532.1771.2197.3917.1992.6436-.6606.0681-1.1545.1495-1.4813.245-.8308.2383-1.2461.6913-1.2461 1.3586 0 .4222.1533.7695.4598 1.0419.3132.2654.6845.3982 1.1134.3982.4698 0 .8545-.1125 1.1542-.3372v.1432c0 .0682.0374.102.1123.102h.7048c.068 0 .102-.0338.102-.102V11.372c0-.6604-.2245-1.1406-.6739-1.4403-.3065-.2043-.6776-.3063-1.1134-.3063zm4.3225 0c-.6742 0-1.195.2622-1.5627.7865-.3133.4359-.4699.9671-.4699 1.5936 0 .6604.1634 1.2087.4903 1.6444.3744.4972.892.7455 1.5526.7455.5313 0 .9567-.1327 1.2768-.3982v.531c0 .858-.4122 1.287-1.236 1.287-.361 0-.732-.1907-1.1132-.572a.098.098 0 00-.0716-.0306c-.034 0-.0613.0102-.0817.0307l-.4802.48c-.0408.0613-.0375.1124.0103.1532.1361.1157.2554.2129.3576.2911.102.0783.1905.1413.2656.189.354.1975.7284.2961 1.1235.2961.6808 0 1.207-.1925 1.5781-.577.3711-.3848.5567-.9484.5567-1.6903V9.8196c0-.068-.034-.102-.102-.102h-.705c-.0682 0-.1021.034-.1021.102v.2043c-.3471-.2657-.7763-.3985-1.287-.3985zm4.8021 0c-.6742 0-1.195.2622-1.5627.7865-.3133.4359-.4699.9671-.4699 1.5936 0 .6604.1633 1.2087.4903 1.6444.3744.4972.892.7455 1.5526.7455.5311 0 .9566-.1327 1.2768-.3982v.531c0 .858-.4122 1.287-1.236 1.287-.361 0-.732-.1907-1.1133-.572a.098.098 0 00-.0716-.0306c-.034 0-.0612.0102-.0816.0307l-.48.48c-.0409.0613-.0376.1124.01.1532.1363.1157.2555.2129.3576.2911.1021.0783.1906.1413.2657.189.354.1975.7285.2961 1.1237.2961.6808 0 1.2068-.1925 1.5781-.577.371-.3848.5565-.9484.5565-1.6903V9.8196c0-.068-.034-.102-.102-.102h-.7049c-.0682 0-.1022.034-.1022.102v.2043c-.3474-.2657-.7763-.3985-1.287-.3985zm6.7457 0c-.6537 0-1.185.211-1.5936.6332-.4427.4632-.664 1.0283-.664 1.6956 0 .7083.225 1.2905.6743 1.7467.463.463 1.042.6945 1.7366.6945.6467 0 1.2154-.1838 1.7057-.5515.0545-.041.0545-.0884 0-.143l-.4802-.4903c-.041-.0409-.0919-.0409-.1533 0-.2998.2112-.6368.3167-1.0112.3167-.4222 0-.7729-.119-1.052-.3576-.2452-.2248-.3882-.5038-.429-.8375h3.3197c.0679 0 .1022-.0341.1022-.1023l.01-.2244c.0341-.6878-.1668-1.26-.6025-1.7162-.4224-.4426-.9432-.664-1.5627-.664zm-.0206.7865c.3268 0 .6062.1056.8377.3166.2452.211.371.4734.378.7865h-2.4618c.0613-.3269.2077-.5925.4392-.7968.2313-.2042.5004-.3063.8069-.3063zm-11.4249.102c.6196 0 1.0146.2181 1.1848.6538v1.6854c-.1702.4358-.5755.6538-1.2155.6538-.3133 0-.5687-.0986-.7661-.2963-.2656-.2518-.3983-.6538-.3983-1.2053 0-.9941.3984-1.4914 1.1951-1.4914zm4.802 0c.6196 0 1.0148.2181 1.1851.6538h-.0002v1.6854c-.1703.4358-.5755.6538-1.2155.6538-.3132 0-.5686-.0986-.7661-.2963-.2655-.2518-.3983-.6538-.3983-1.2053 0-.9941.3983-1.4914 1.195-1.4914zm-8.3586 1.6547v1.0215c-.286.286-.6675.412-1.1441.3779-.1703-.0135-.32-.0663-.4493-.1582-.1294-.0919-.2045-.2129-.2249-.3627-.0341-.2657.1158-.47.4495-.6129.2452-.1088.7013-.1974 1.3688-.2656z",
   Monkeytype:
    "M -430 -910 C -424.481 -910 -420 -905.519 -420 -900 C -420 -894.481 -424.481 -890 -430 -890 C -435.519 -890 -440 -894.481 -440 -900 C -440 -905.519 -435.519 -910 -430 -910 Z " +
    "M -570 -910 L -510 -910 C -504.481 -910 -500 -905.519 -500 -900 C -500 -894.481 -504.481 -890 -510 -890 L -570 -890 C -575.519 -890 -580 -894.481 -580 -900 C -580 -905.519 -575.519 -910 -570 -910 Z " +
    "M -590 -970 C -584.481 -970 -580 -965.519 -580 -960 L -580 -940 C -580 -934.481 -584.481 -930 -590 -930 C -595.519 -930 -600 -934.481 -600 -940 L -600 -960 C -600 -965.519 -595.519 -970 -590 -970 Z " +
    "M -639.991 -960.515 C -639.72 -976.836 -626.385 -990 -610 -990 C -602.32 -990 -595.31 -987.108 -590 -982.355 C -584.69 -987.108 -577.68 -990 -570 -990 C -553.615 -990 -540.28 -976.836 -540.009 -960.515 C -540.001 -960.345 -540 -960.172 -540 -960 L -540 -940 C -540 -934.481 -544.481 -930 -550 -930 C -555.519 -930 -560 -934.481 -560 -940 L -560 -960 C -560 -965.519 -564.481 -970 -570 -970 C -575.519 -970 -580 -965.519 -580 -960 L -580 -940 C -580 -934.481 -584.481 -930 -590 -930 C -595.519 -930 -600 -934.481 -600 -940 L -600 -960 C -600 -965.519 -604.481 -970 -610 -970 C -615.519 -970 -620 -965.519 -620 -960 L -620 -940 C -620 -934.481 -624.481 -930 -630 -930 C -635.519 -930 -640 -934.481 -640 -940 L -640 -960 C -640 -960.172 -639.996 -960.344 -639.991 -960.515 Z " +
    "M -460 -930 L -460 -900 C -460 -894.481 -464.481 -890 -470 -890 C -475.519 -890 -480 -894.481 -480 -900 L -480 -930 L -508.82 -930 C -514.99 -930 -520 -934.481 -520 -940 C -520 -945.519 -514.99 -950 -508.82 -950 L -431.18 -950 C -425.01 -950 -420 -945.519 -420 -940 C -420 -934.481 -425.01 -930 -431.18 -930 L -460 -930 Z " +
    "M -470 -990 L -430 -990 C -424.481 -990 -420 -985.519 -420 -980 C -420 -974.481 -424.481 -970 -430 -970 L -470 -970 C -475.519 -970 -480 -974.481 -480 -980 C -480 -985.519 -475.519 -990 -470 -990 Z " +
    "M -630 -910 L -610 -910 C -604.481 -910 -600 -905.519 -600 -900 C -600 -894.481 -604.481 -890 -610 -890 L -630 -890 C -635.519 -890 -640 -894.481 -640 -900 C -640 -905.519 -635.519 -910 -630 -910 Z " +
    "M -515 -990 L -510 -990 C -504.481 -990 -500 -985.519 -500 -980 C -500 -974.481 -504.481 -970 -510 -970 L -515 -970 C -520.519 -970 -525 -974.481 -525 -980 C -525 -985.519 -520.519 -990 -515 -990 Z " +
    "M -660 -910 L -680 -910 L -680 -980 C -680 -1007.596 -657.596 -1030 -630 -1030 L -430 -1030 C -402.404 -1030 -380 -1007.596 -380 -980 L -380 -900 C -380 -872.404 -402.404 -850 -430 -850 L -630 -850 C -657.596 -850 -680 -872.404 -680 -900 L -680 -920 L -660 -920 L -660 -900 C -660 -883.443 -646.557 -870 -630 -870 L -430 -870 C -413.443 -870 -400 -883.443 -400 -900 L -400 -980 C -400 -996.557 -413.443 -1010 -430 -1010 L -630 -1010 C -646.557 -1010 -660 -996.557 -660 -980 L -660 -910 Z",
};

const PROFILES: {
  name: ProfileName;
  href: string;
  color: string;
}[] = [
  {
    name: "GitHub",
    href: "https://github.com/Fateennr",
    color: "text-neutral-100",
  },
  {
    name: "Codeforces",
    href: "https://codeforces.com/profile/Fateen_Btw__",
    color: "text-[#FFA116]",
  },
  {
    name: "LeetCode",
    href: "https://leetcode.com/u/cPhmDZsR9U/",
    color: "text-[#FFA116]",
  },
  {
    name: "Kaggle",
    href: "https://www.kaggle.com/fateennr",
    color: "text-[#20BEFF]",
  },
  {
    name: "Monkeytype",
    href: "https://monkeytype.com/profile/fateennt",
    color: "text-[#EAB308]",
  },
];

const VIEWBOXES: Partial<Record<ProfileName, string>> = {
  Monkeytype: "-680 -1030 300 180",
    GitHub: "0 0 16 16",
};

function ProfileIcon({ name }: { name: ProfileName }) {

  return (
    <svg
      aria-hidden="true"
      className="size-5"
      fill="currentColor"
      viewBox={VIEWBOXES[name] ?? "0 0 24 24"}
    >
      <path d={PROFILE_PATHS[name]} />
    </svg>
  );
}

export default function AboutSection(){

    const Contents = {
        "title" : "I am Fateen Noor Rafee",
        "description" : `A **Computer Science** graduate from Islamic University of Technology (IUT), passionate about building things to solve problems.

Currently, I'm navigating the transition from Academia to Industry while preparing for the next chapter of my academic journey through Higher Studies.

# A little about my journey:

- **Professional:** Actively exploring Software Engineering and AI-related opportunities where I can contribute, learn, and build impactful solutions.

- **Research:** Primarily focused on **Computer Vision**, with a growing interest in **Mechanistic Interpretability** and understanding the inner workings of intelligent systems.

- **Academic:** Planning to pursue higher studies and deepen my knowledge through research and advanced learning.
- **Personal:** Driven by curiosity, I enjoy solving problems at **Leetcode** or **Codeforces**, experimenting with emerging technologies, and turning ideas into creative projects.`,
        "profile_image_src" : "/profile_image.png"
};

    return(
                  <section
          id="work"
        className="border-y border-white/10"
      >
        <style>{`
          @keyframes about-content-rise {
            from { opacity: 0; transform: translateY(12px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .about-content-reveal {
            animation: about-content-rise 650ms cubic-bezier(0.16, 1, 0.3, 1) both;
          }
          @media (prefers-reduced-motion: reduce) {
            .about-content-reveal { animation: none; }
          }
        `}</style>

        <div className="mx-auto max-w-6xl px-6 py-24">
            <div className="grid items-start gap-12 md:grid-cols-[2fr_1fr] lg:gap-20">
              <div>
                <p
                  className="about-content-reveal font-mono text-sm text-neutral-500"
                  style={{ animationDelay: "50ms" }}
                >
                  01 / ABOUT
                </p>

                <h2
                  className="about-content-reveal mt-4 max-w-3xl text-3xl font-semibold leading-tight md:text-4xl"
                  style={{ animationDelay: "120ms" }}
                >
                  {Contents.title}
                </h2>

                <div
                  className="about-content-reveal mt-8 max-w-3xl text-base leading-7 text-neutral-400 md:text-lg"
                  style={{ animationDelay: "190ms" }}
                >
                  <ReactMarkdown
                    remarkPlugins={[remarkGfm]}
                    components={{
                      p: ({ children }) => (
                        <p className="mb-4 last:mb-0">{children}</p>
                      ),
                      h1: ({ children }) => (
                        <h3 className="mb-4 mt-8 border-b border-white/10 pb-3 text-lg font-semibold tracking-wide text-neutral-200">
                          {children}
                        </h3>
                      ),
                      ul: ({ children }) => (
                        <ul className="mt-4 space-y-3">{children}</ul>
                      ),
                      li: ({ children }) => (
                        <li className="rounded-r-lg border-l-2 border-white/20 bg-white/[0.03] px-4 py-3 text-sm leading-6 transition-all duration-300 hover:scale-[1.02] hover:border-white/40 hover:bg-white/[0.06] md:text-base">
                          {children}
                        </li>
                      ),
                      strong: ({ children }) => (
                        <strong className="font-semibold text-white">
                          {children}
                        </strong>
                      ),
                    }}
                  >
                    {Contents.description}
                  </ReactMarkdown>
                </div>
              </div>

              <div
                className="about-content-reveal ml-auto mt-25 w-full max-w-md"
                style={{ animationDelay: "260ms" }}
              >
                <div className="ml-auto w-1/2">
                  <div className="relative aspect-square overflow-hidden rounded-2xl border border-white/10 bg-neutral-900/60">
                    <Image
                      src={Contents.profile_image_src}
                      alt="Fateen Noor Rafee"
                      fill
                      sizes="(max-width: 10px) 50vw, 20vw"
                      className="object-cover transition-transform duration-700 motion-safe:hover:scale-[1.02]"
                    />
                  </div>
                </div>

                <div className="ml-auto mt-6 w-1/2">
                  <h3 className="mb-3 font-mono text-xs tracking-widest text-neutral-500">
                    PROFILES
                  </h3>
                  <div className="flex justify-start gap-2">
                    {PROFILES.map((profile) => (
                      <a
                        key={profile.name}
                        href={profile.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${profile.name} profile`}
                        className="flex items-center justify-center rounded-lg p-2 text-sm text-neutral-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.05]"
                      >
                        <span className={profile.color}>
                          <ProfileIcon name={profile.name} />
                        </span>
                        {/* <span>{profile.name}</span> */}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

        {/* </div> */}

      </section>
    );
}