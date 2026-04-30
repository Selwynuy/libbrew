const features = [
  {
    icon: (
      <svg viewBox="0 0 32 32" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M4 6h24v18a2 2 0 01-2 2H6a2 2 0 01-2-2V6z" />
        <path d="M4 11h24M9 6V4M23 6V4" />
      </svg>
    ),
    title: "Reservable Tables",
    body: "Book your favorite seat ahead. Solo nooks, pair tables, or the long study bench by the window.",
  },
  {
    icon: (
      <svg viewBox="0 0 32 32" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M16 4v8M4 16h8M16 20v8M20 16h8" />
        <circle cx="16" cy="16" r="3" />
      </svg>
    ),
    title: "Fast, Free Wi-Fi",
    body: "300 Mbps fiber, dedicated for guests. Power outlets at every table — no fighting for the plug.",
  },
  {
    icon: (
      <svg viewBox="0 0 32 32" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M6 4h14l6 6v18a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2z" />
        <path d="M20 4v6h6M10 18h12M10 22h8" />
      </svg>
    ),
    title: "Borrow a Book",
    body: "Over 200 titles on the shelves. Read in, or borrow with a small refundable deposit.",
  },
  {
    icon: (
      <svg viewBox="0 0 32 32" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="16" cy="16" r="12" />
        <path d="M16 8v8l5 3" />
      </svg>
    ),
    title: "Quiet Hours",
    body: "Whisper-mode windows: 10am–2pm and 7pm–close. Calls and meetings welcome outside those windows.",
  },
];

export function Experience() {
  return (
    <section
      id="experience"
      className="relative py-20 sm:py-24 lg:py-32 px-4 sm:px-6 overflow-hidden"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[80%] bg-warm-glow pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 lg:mb-20">
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-amber">
            ◦ Chapter 04 — The Hub
          </span>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-coffee mt-5 sm:mt-6 leading-[0.95] font-semibold">
            More than a café.
            <br />
            <span className="font-serif italic font-light normal-case">A space to think.</span>
          </h2>
          <p className="text-base sm:text-lg text-coffee/70 mt-6 sm:mt-8 leading-relaxed px-2 sm:px-0">
            Lib.brew was designed for the way people actually work today —
            half-deep work, half-conversation, all-day caffeine. Pick your
            corner and stay a while.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 lg:gap-8">
          {features.map((f, i) => (
            <div
              key={f.title}
              className="group relative p-6 sm:p-8 bg-cream-light border border-coffee/10 hover:border-amber transition-all hover:-translate-y-1 duration-300"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="absolute top-0 right-0 w-0 h-0 border-l-[20px] border-l-transparent border-t-[20px] border-t-amber opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="text-amber mb-4 sm:mb-5">{f.icon}</div>
              <div className="font-mono text-xs text-coffee/40 mb-2 tracking-widest">
                0{i + 1}
              </div>
              <h3 className="font-display text-xl sm:text-2xl text-coffee mb-3 font-semibold">
                {f.title}
              </h3>
              <p className="text-coffee/70 text-sm leading-relaxed">
                {f.body}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 sm:mt-20 lg:mt-24 relative bg-coffee text-cream p-8 sm:p-12 md:p-16 overflow-hidden">
          <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-amber/20 blur-3xl" />

          <div className="relative grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.3em] text-amber">
                Coming Soon
              </span>
              <h3 className="font-display text-3xl sm:text-4xl md:text-5xl mt-4 leading-tight font-semibold">
                Pick your seat,
                <br />
                <span className="font-serif italic font-light text-amber normal-case">
                  before you arrive.
                </span>
              </h3>
            </div>
            <div className="space-y-5 sm:space-y-6">
              <p className="text-cream/80 leading-relaxed text-sm sm:text-base">
                A live floor plan of the café — see what&apos;s open, hold
                your spot for up to two hours, and skip the small wait at
                peak times. Launching soon.
              </p>
              <a
                href="/reserve"
                className="inline-flex items-center gap-3 bg-amber text-coffee px-6 sm:px-8 py-3 sm:py-4 font-medium tracking-wide hover:bg-cream transition-colors group"
              >
                Get Notified
                <span className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
