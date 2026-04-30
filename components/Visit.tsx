const LIB_BREW_LAT = 6.219486;
const LIB_BREW_LNG = 125.069347;
const BBOX_DELTA = 0.006;

function LocationMap() {
  const minLng = LIB_BREW_LNG - BBOX_DELTA;
  const minLat = LIB_BREW_LAT - BBOX_DELTA;
  const maxLng = LIB_BREW_LNG + BBOX_DELTA;
  const maxLat = LIB_BREW_LAT + BBOX_DELTA;
  const bbox = `${minLng}%2C${minLat}%2C${maxLng}%2C${maxLat}`;
  const marker = `${LIB_BREW_LAT}%2C${LIB_BREW_LNG}`;
  const embedSrc = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${marker}`;
  const fullMapHref = `https://www.openstreetmap.org/?mlat=${LIB_BREW_LAT}&mlon=${LIB_BREW_LNG}#map=17/${LIB_BREW_LAT}/${LIB_BREW_LNG}`;
  const directionsHref = `https://www.openstreetmap.org/directions?to=${LIB_BREW_LAT}%2C${LIB_BREW_LNG}`;

  return (
    <div className="relative">
      <div className="relative aspect-square sm:aspect-[4/3] bg-sand border border-coffee/20 overflow-hidden shadow-xl shadow-coffee/10">
        <iframe
          title="Lib.brew location map"
          src={embedSrc}
          className="w-full h-full border-0 grayscale-[20%] contrast-[1.05] saturate-[0.85]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />

        <div className="pointer-events-none absolute top-4 left-4 bg-coffee text-cream px-3 py-1.5 text-[10px] font-mono uppercase tracking-widest shadow-lg">
          ◦ You&apos;ll find us here
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs font-mono uppercase tracking-widest text-coffee/60">
        <a
          href={directionsHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-coffee hover:text-amber transition-colors"
        >
          Get directions →
        </a>
        <a
          href={fullMapHref}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-amber transition-colors"
        >
          View larger map ↗
        </a>
        <span className="text-coffee/40 normal-case tracking-normal">
          © OpenStreetMap contributors
        </span>
      </div>
    </div>
  );
}

export function Visit() {
  return (
    <section
      id="visit"
      className="relative py-20 sm:py-24 lg:py-32 px-4 sm:px-6 border-t border-coffee/10"
    >
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-10 lg:gap-16">
        <div className="lg:col-span-5">
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-amber">
            ◦ Chapter 05 — Visit Us
          </span>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-coffee mt-5 sm:mt-6 leading-[0.95] mb-8 sm:mb-10 font-semibold">
            Find us between
            <br />
            <span className="font-serif italic font-light normal-case">two good books.</span>
          </h2>

          <div className="space-y-6 sm:space-y-8">
            <div>
              <div className="font-mono text-xs uppercase tracking-[0.25em] text-coffee/50 mb-2">
                Address
              </div>
              <div className="font-display text-lg sm:text-xl text-coffee leading-snug">
                Lib.brew Coworking Space
                <br />
                <span className="text-coffee/70 normal-case">
                  Update with your street address, city, Philippines
                </span>
              </div>
            </div>

            <div>
              <div className="font-mono text-xs uppercase tracking-[0.25em] text-coffee/50 mb-2">
                Hours
              </div>
              <ul className="space-y-1.5 text-coffee">
                {[
                  ["Mon — Thu", "8:00 AM – 11:00 PM"],
                  ["Fri — Sat", "8:00 AM – 1:00 AM"],
                  ["Sunday", "10:00 AM – 10:00 PM"],
                ].map(([day, hrs]) => (
                  <li
                    key={day}
                    className="flex justify-between max-w-xs font-mono text-sm"
                  >
                    <span className="text-coffee/70">{day}</span>
                    <span>{hrs}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="font-mono text-xs uppercase tracking-[0.25em] text-coffee/50 mb-2">
                Find us online
              </div>
              <a
                href="https://instagram.com/lib.brew"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-coffee hover:text-amber transition-colors"
              >
                <span className="font-display text-xl normal-case">@lib.brew</span>
                <span>↗</span>
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <LocationMap />
        </div>
      </div>
    </section>
  );
}
