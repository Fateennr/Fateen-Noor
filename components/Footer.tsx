

export default function Footer(){
    return(
        <footer className="border-t border-white/10">
            <div className="mx-auto flex max-w-6xl
                        justify-between px-6 py-8
                        text-xs text-neutral-600">

            <span>
                © {new Date().getFullYear()} Fateen Noor Rafee
            </span>

            </div>
      </footer>
    )
}