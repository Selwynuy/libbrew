export function About() {
  return (
    <section
      id="about"
      className="relative py-20 sm:py-24 lg:py-32 px-4 sm:px-6 border-t border-coffee/10"
    >
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-10 lg:gap-16">
        <div className="lg:col-span-4">
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-amber">
            ◦ Chapter 02
          </span>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-coffee mt-5 sm:mt-6 leading-[0.95] font-semibold">
            A library
            <br />
            <span className="font-serif italic font-light normal-case">that pours.</span>
          </h2>
        </div>

        <div className="lg:col-span-8 space-y-6 sm:space-y-8 text-base sm:text-lg text-coffee/80 leading-relaxed">
          <p className="text-xl sm:text-2xl md:text-3xl font-serif italic text-coffee">
            We built Lib.brew for the long readers, the deep thinkers, the
            ones who treat a coffee like a chapter.
          </p>

          <p>
            Every drink on our menu is named after the room it belongs in —
            a <em>Bookmark</em>, a <em>Script</em>, a <em>Spark</em>. Our
            baristas pull each shot the way a good editor reads a sentence:
            slowly, on purpose, never twice the same way.
          </p>

          <p>
            The bookshelves around you aren&apos;t decoration. Pull one
            down. Take it to your table. Bring it back when you&apos;re
            done, or borrow it for the week — we trust you.
          </p>

          <div className="grid sm:grid-cols-3 gap-5 sm:gap-6 pt-4 sm:pt-8">
            {[
              {
                num: "01",
                title: "Slow Coffee",
                body: "Single-origin beans, brewed by hand. No rush, no shortcuts.",
              },
              {
                num: "02",
                title: "Open Shelves",
                body: "Hundreds of books, free to read in. Borrow with a deposit.",
              },
              {
                num: "03",
                title: "Quiet Hours",
                body: "10am–2pm and 7pm–close. Whisper-only. Wi-Fi always strong.",
              },
            ].map((p) => (
              <div
                key={p.num}
                className="border-l-2 border-amber pl-5 py-2"
              >
                <div className="font-mono text-xs text-amber tracking-widest mb-2">
                  {p.num}
                </div>
                <div className="font-display text-xl text-coffee mb-2 font-semibold">
                  {p.title}
                </div>
                <div className="text-sm text-coffee/70 leading-relaxed">
                  {p.body}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
