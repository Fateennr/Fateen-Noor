

export default function Keyboard( active : string | null ){
    const ROWS = [
        ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
        ["a", "s", "d", "f", "g", "h", "j", "k", "l"],
        ["z", "x", "c", "v", "b", "n", "m"],
    ];

    const ROW_INDENT = ["ml-0", "ml-2 md:ml-5", "ml-4 md:ml-10"];

    function Key({
    label,
    pressed,
    wide,
    }: {
    label?: string;
    pressed: boolean;
    wide?: boolean;
    }) {
    return (
        <div
        className={[
            "flex h-7 items-center justify-center rounded-md border",
            "font-mono text-[0.625rem] uppercase transition-all ease-out md:h-11 md:text-base",
            wide ? "w-28 md:w-56" : "w-[1.375rem] md:w-11",
            // fast on press, slow fade on release = afterglow
            pressed
            ? "translate-y-0.5 scale-95 border-neutral-100 bg-neutral-100 " +
                "text-neutral-900 shadow-[0_0_24px_rgba(255,255,255,0.35)] duration-75"
            : "border-neutral-800 text-neutral-600 duration-500",
        ].join(" ")}
        >
        {label}
        </div>
    );
    }




    return (
            <div className="mt-0 flex w-fit max-w-full flex-col gap-1 rounded-xl bg-transparent p-2 md:mt-12 md:gap-1.5 md:p-7">
              {ROWS.map((row, i) => (
                <div key={i} className={`flex gap-1 md:gap-1.5 ${ROW_INDENT[i]}`}>
                  {row.map((k) => (
                    <Key key={k} label={k} pressed={active === k} />
                  ))}
                </div>
              ))}
              <div className="ml-6 flex md:ml-10">
                <Key wide pressed={active === "space"} />
              </div>
            </div>
    );
}