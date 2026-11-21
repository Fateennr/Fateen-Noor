

export default function ContactSection(){
    return(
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
    );
}