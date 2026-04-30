import Image from "next/image";

export function Hero() {
  return (
    <section className="relative flex items-start lg:items-center min-h-[640px] lg:min-h-screen pt-24 sm:pt-28 lg:pt-24 pb-10 sm:pb-12 overflow-hidden">
      <Image
        src="/hero.png"
        alt="Lib.brew interior — wood-mounted brand signage above a counter with brewing equipment, bookshelves to the left and warm city light through the window"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[70%_center] sm:object-center -z-10"
      />

      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-coffee-deep/90 via-coffee-deep/55 to-coffee-deep/30" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-coffee-deep/85 via-transparent to-coffee-deep/40" />

      <div className="absolute left-8 top-32 bottom-32 w-px bg-gradient-to-b from-transparent via-amber/60 to-transparent hidden xl:block" />

      <div className="absolute top-32 right-12 hidden xl:flex flex-col items-end gap-3 text-cream/60">
        <span className="font-mono text-xs uppercase tracking-[0.3em]">
          Chapter 01
        </span>
        <span className="block w-12 h-px bg-amber" />
        <span className="font-mono text-xs">Est. 2025</span>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 w-full grid lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 z-10">
          <div className="reveal" style={{ animationDelay: "0.1s" }}>
            <span className="inline-flex items-center gap-3 mb-5">
              <span className="w-8 h-px bg-amber" />
              <span className="font-mono text-xs uppercase tracking-[0.3em] text-amber-light">
                Café · Coworking · Library
              </span>
            </span>
          </div>

          <h1
            className="font-display text-cream mb-4 reveal drop-shadow-[0_2px_24px_rgba(15,8,4,0.6)]"
            style={{ animationDelay: "0.2s" }}
          >
            <span className="block text-[clamp(2.5rem,7vw,4rem)] leading-[0.95] font-bold">
              Sip a chapter,
              <br />
              brew a <span className="text-amber">story</span>.
            </span>
          </h1>

          <p
            className="font-serif italic text-cream/90 text-[clamp(0.95rem,1.3vw,1.15rem)] mb-5 max-w-md leading-snug reveal"
            style={{ animationDelay: "0.35s" }}
          >
            Pull up a chair. Pull a fresh shot. Pick a{" "}
            <em className="text-amber not-italic font-normal">libro</em>.
          </p>

          <p
            className="text-sm text-cream/75 max-w-md mb-8 leading-relaxed reveal"
            style={{ animationDelay: "0.45s" }}
          >
            <span className="font-medium text-cream">LIB.brew</span> — from{" "}
            <em className="text-cream not-italic font-medium">libro</em>, Filipino for{" "}
            <span className="font-medium text-cream">book</span>. A café, a coworking
            space, and a shelf full of stories.
          </p>

          <div
            className="flex flex-wrap gap-3 reveal"
            style={{ animationDelay: "0.55s" }}
          >
            <a
              href="#menu"
              className="group bg-amber text-coffee-deep px-6 py-3 text-sm font-medium tracking-wide flex items-center gap-2 hover:bg-cream transition-colors shadow-lg shadow-coffee-deep/40"
            >
              See the Menu
              <span className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </a>
            <a
              href="/reserve"
              className="border border-cream/40 text-cream px-6 py-3 text-sm font-medium tracking-wide hover:bg-cream hover:text-coffee transition-colors backdrop-blur-sm"
            >
              Reserve a Seat
            </a>
          </div>

          <div
            className="mt-8 reveal"
            style={{ animationDelay: "0.7s" }}
          >
            <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-amber-light mb-3">
              ◦ Coworking rates
            </div>
            <div className="grid grid-cols-3 gap-1.5 sm:gap-2 max-w-lg">
              {[
                { price: "₱39", unit: "/ hr", label: "Drop-in" },
                { price: "₱399", unit: "/ wk", label: "Student", highlight: true },
                { price: "₱499", unit: "/ wk", label: "Regular" },
              ].map((p) => (
                <div
                  key={p.label}
                  className={`border p-2.5 sm:p-3 backdrop-blur-md transition-colors ${
                    p.highlight
                      ? "border-amber bg-amber/25"
                      : "border-cream/25 bg-coffee-deep/55"
                  }`}
                >
                  <div className="font-display text-lg sm:text-2xl md:text-3xl text-cream font-bold leading-none whitespace-nowrap">
                    {p.price}
                  </div>
                  <div className="font-mono text-[9px] sm:text-[10px] uppercase tracking-wider text-cream/70 mt-1">
                    {p.unit}
                  </div>
                  <div className="text-[9px] sm:text-[10px] uppercase tracking-widest text-cream/85 mt-2 truncate">
                    {p.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-cream/60">
        <span className="font-mono text-[10px] uppercase tracking-[0.3em]">
          Scroll
        </span>
        <span className="block w-px h-8 bg-cream/40 animate-pulse" />
      </div>
    </section>
  );
}
