

export default function AchievementSection(){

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



    return(
    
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
    );
}