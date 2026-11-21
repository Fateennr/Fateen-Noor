import Link from "next/link";



export default function BlogSection(){
    return(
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
    );
}