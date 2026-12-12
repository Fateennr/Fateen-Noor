import Link from "next/link";


export default function Navbar(){
    return(
        <>
                  {/* ================= NAVBAR ================= */}
            
                  <nav className="sticky top-0 z-50 border-b
                                  border-white/10 bg-[#121212]/90
                                  backdrop-blur">
            
                    <div className="mx-auto flex max-w-6xl
                                    items-center justify-between
                                    px-6 py-5">
            
                      <Link
                        href="/"
                        className="text-lg font-semibold tracking-tight"
                      >
                        Fateennr<span className="text-neutral-500">.</span>
                      </Link>
            
                      <div className="hidden gap-7 text-sm text-neutral-400
                                      md:flex">
            
                        <a href="#work" className="hover:text-white">
                          Whoami
                        </a>
            
                        <a href="#projects" className="hover:text-white">
                          Projects
                        </a>
            
                        <a href="#research" className="hover:text-white">
                          Research
                        </a>
            
                        <Link
                          href="https://fateennr.github.io/portfolio/"
                          className="hover:text-white"
                        >
                          Blogs
                        </Link>
            
                        {/* <a
                          href="https://github.com/Fateennr"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-white"
                        >
                          GitHub
                        </a> */}
            
                      </div>
            
                      <a
                        href="#contact"
                        className="rounded-full border border-white/20
                                   px-4 py-2 text-sm
                                   hover:bg-white hover:text-black"
                      >
                        Let's Connect
                      </a>
            
                    </div>
            
                  </nav>
            
        </>
    );
}