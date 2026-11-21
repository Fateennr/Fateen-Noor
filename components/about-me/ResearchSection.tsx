export default function ResearchSection(){
    return(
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
    );
}