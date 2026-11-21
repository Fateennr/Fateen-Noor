

export default function ExperienceSection(){


    const tasks = [
        {
            id: 1,
            text: "Joined as one of the first members of the technology team, contributing to early product planning, technical direction, and development.",
        },
        {
            id: 2,
            text: "Contributed to the delivery of GenieA, my first major project at the company, working across three integrated product systems. Worked with 500+ verified officers and conducted field sessions with 100+ officers to gather product feedback.",
        },
        {
            id: 3,
            text: "Developed a CRM system for 200+ users, reducing manual workload by 60%.",
        },
        {
            id: 4,
            text: "Took ownership of planning and developing two initial products, coordinating directly with clients and organizational authorities to translate operational requirements into working solutions.",
        },
        {
            id: 5,
            text: "Led client-facing implementation activities, including requirement gathering, product demonstrations, deployment, and feedback collection.",
        },
        {
            id: 6,
            text: "Represented the company during field operations, collaborating directly with police personnel, citizens, and relevant authorities to validate system functionality and gather feedback. ",
        },
        {
            id: 7,
            text: "Took ownership of planning and developing two initial products, coordinating directly with clients and organizational authorities to translate operational requirements into working solutions. Participated in on-site testing, deployment, troubleshooting, and user training, ensuring the delivered systems were operational and effectively adopted by end users.",
        },
    ];

    const renderTaskText = (text: string) =>
        text.split(/(\d[\d,]*(?:\.\d+)?(?:[+%])?)/g).map((part, index) =>
            /^\d/.test(part) ? (
                <strong key={index} className="font-semibold text-[#BFBCBC]">
                    {part}
                </strong>
            ) : (
                part
            )
        );

    return(
        <section className="mx-auto max-w-6xl px-6 py-24">

        <p className="font-mono text-sm text-neutral-500">
          02 / EXPERIENCE
        </p>

        <div className="mt-12 space-y-12">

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

              <ul className="mt-6 list-disc space-y-3 pl-5 text-sm
                             leading-7 text-neutral-400">

                {tasks.map((task) => (
                  <li key={task.id}>{renderTaskText(task.text)}</li>
                ))}
              </ul>

            </div>

            {/* Backdoor Private Ltd. */}

            <div className="border-b border-white/10 pb-10">

              <div className="flex flex-col justify-between
                              gap-2 md:flex-row">

                <div>
                  <h3 className="text-xl font-semibold">
                    Industrial Trainee - Cybersecurity
                  </h3>

                  <p className="mt-1 text-neutral-500">
                    Backdoor Private Ltd. · Dhaka, Bangladesh
                  </p>
                </div>

                <p className="font-mono text-sm text-neutral-500">
                  September 2025 — November 2025
                </p>

              </div>

              <ul className="mt-6 max-w-3xl list-disc pl-5 text-sm
                             leading-7 text-neutral-400">
                <li>
                  Completed industrial training in cybersecurity fundamentals, with hands-on labs on network security, vulnerability assessment, and secure system practices.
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

              <ul className="mt-6 max-w-3xl list-disc text-sm
                            leading-7 text-neutral-400 pl-5">

                <li> Evaluated and annotated code generated by
                large language models, identifying bugs,
                edge cases and inefficiencies across
                diverse programming problems.
</li>
              </ul>

          </div>

        </div>

      </section>

    );
}