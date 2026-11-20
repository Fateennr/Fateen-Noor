

export default function HeroSection(){

    
      const InfoList = {
        "tags" : "SOFTWARE ENGINEER · RESEARCHER",
        "smallDescription" : ""
      }
    
    return(
        <div>
            <p className="mb-6 font-mono text-sm text-neutral-500">
              {InfoList.tags}
            </p>

            <h1 className="max-w-4xl text-5xl font-bold
                           leading-[1.05] tracking-tight
                           md:text-7xl">

              Turning curiosities into{" "}
              <span className="text-neutral-500">
                creative ideas.
              </span>

            </h1>

            <p className="mt-8 max-w-2xl text-lg
                          leading-8 text-neutral-400">

              {InfoList.smallDescription}

            </p>


        </div>
    );
}