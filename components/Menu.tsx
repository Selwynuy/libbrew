type MenuItem = {
  name: string;
  subtitle?: string;
  price: number;
  size?: string;
  tag?: string;
};

const cozyChapter: MenuItem[] = [
  { name: "Biscoff Milk Bliss", subtitle: "Milky Biscoff", price: 139, size: "16oz", tag: "★" },
  { name: "Emerald Choco Bliss", subtitle: "Chocolate Pistachio", price: 139, size: "16oz" },
  { name: "Pistachio Milk Dream", subtitle: "Milky Pistachio", price: 139, size: "16oz" },
  { name: "Bookmark Blend", subtitle: "Chocolate Caramel", price: 107, size: "16oz" },
  { name: "Scholar Archive", subtitle: "Chocolate Matcha", price: 107, size: "16oz" },
  { name: "Cocoa Script", subtitle: "Milky Choco", price: 107, size: "16oz" },
];

const coldCaffeine: MenuItem[] = [
  { name: "Green Chapter", subtitle: "Dirty Matcha", price: 119, size: "16oz", tag: "★" },
  { name: "Berry Shot", subtitle: "Strawberry Espresso", price: 119, size: "16oz" },
  { name: "Golden Bookmark", subtitle: "Caramel Macchiato", price: 109, size: "16oz" },
  { name: "Hispanic Archive", subtitle: "Spanish Latte", price: 109, size: "16oz", tag: "★" },
  { name: "Café Annotation", subtitle: "Mocha Latte", price: 109, size: "16oz" },
  { name: "Sweet Script", subtitle: "Vanilla Latte", price: 109, size: "16oz" },
];

const pasta: MenuItem[] = [
  { name: "Chicken Alfredo", price: 160 },
  { name: "Carbonara", price: 155 },
  { name: "Spaghetti", price: 150 },
  { name: "Aglio Olio", price: 145 },
];

const waffles: MenuItem[] = [
  { name: "Golden Lotus Biscoff Dream", price: 88 },
  { name: "Emerald Pistachio Luxe", price: 88 },
  { name: "Hazelnut Royale", price: 80 },
  { name: "Midnight Cookies & Cream Bliss", price: 80 },
];

export function Menu() {
  return (
    <section
      id="menu"
      className="relative py-20 sm:py-24 lg:py-32 px-4 sm:px-6 bg-coffee text-cream overflow-hidden"
    >
      <svg
        className="absolute top-0 left-0 right-0 w-full h-8 text-cream"
        viewBox="0 0 1200 32"
        preserveAspectRatio="none"
        aria-hidden
      >
        <path
          d="M0,0 L1200,0 L1200,12 Q1100,28 1000,16 Q900,4 800,20 Q700,32 600,18 Q500,6 400,22 Q300,30 200,16 Q100,4 0,18 Z"
          fill="currentColor"
        />
      </svg>

      <div className="max-w-7xl mx-auto pt-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 sm:mb-16 lg:mb-20">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-amber">
              ◦ Chapter 03 — The Menu
            </span>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl mt-5 sm:mt-6 leading-[0.95] font-semibold">
              Drinks named
              <br />
              <span className="font-serif italic font-light text-amber normal-case">after the books.</span>
            </h2>
          </div>
          <p className="md:max-w-sm text-sm sm:text-base text-cream/70 leading-relaxed">
            A small menu, made well. Every item priced in Philippine peso
            (₱). Prices may shift with the seasons.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10 lg:gap-12 mb-12 sm:mb-16 lg:mb-20">
          <MenuColumn
            title="Cozy Chapter Series"
            subtitle="Signature milk-based comforts"
            items={cozyChapter}
          />
          <MenuColumn
            title="Lib.brew Cold Caffeine"
            subtitle="Iced & ready for long sessions"
            items={coldCaffeine}
          />
        </div>

        <div className="grid md:grid-cols-2 gap-10 lg:gap-12 pt-10 sm:pt-12 border-t border-cream/15">
          <MenuColumn
            title="Pasta — New on the Menu"
            subtitle="Hot plates, made to order"
            items={pasta}
          />
          <MenuColumn
            title="Lib.brew Waffles"
            subtitle="Crisp outside, soft within"
            items={waffles}
          />
        </div>

        <div className="mt-12 sm:mt-16 lg:mt-20 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 sm:gap-6 p-6 sm:p-8 border border-cream/20 bg-cream/5">
          <div>
            <div className="font-display text-xl sm:text-2xl mb-1 font-semibold">
              Combo: Chicken Popcorn + Fries + Soda
            </div>
            <div className="text-cream/60 text-sm">
              The student bundle — perfect for a four-hour study block
            </div>
          </div>
          <div className="flex items-baseline gap-2 self-start sm:self-auto">
            <span className="text-amber font-mono text-sm">₱</span>
            <span className="font-display text-4xl sm:text-5xl text-amber font-bold">179</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function MenuColumn({
  title,
  subtitle,
  items,
}: {
  title: string;
  subtitle: string;
  items: MenuItem[];
}) {
  return (
    <div>
      <div className="mb-8 pb-4 border-b border-cream/15">
        <div className="font-mono text-xs uppercase tracking-[0.25em] text-amber mb-2">
          {title}
        </div>
        <div className="text-cream/60 text-sm italic">{subtitle}</div>
      </div>
      <ul className="space-y-5">
        {items.map((item) => (
          <li
            key={item.name}
            className="group flex items-baseline gap-3 sm:gap-4 cursor-default"
          >
            <span className="flex-shrink-0 text-amber w-3 sm:w-4 text-sm">
              {item.tag || ""}
            </span>
            <div className="flex-1 min-w-0">
              <div className="font-display text-lg sm:text-xl text-cream group-hover:text-amber transition-colors font-medium leading-tight">
                {item.name}
              </div>
              {item.subtitle && (
                <div className="text-xs text-cream/50 mt-0.5">
                  {item.subtitle}
                </div>
              )}
            </div>
            <span
              className="hidden sm:block flex-1 border-b border-dotted border-cream/20 mb-1.5 min-w-[20px]"
              aria-hidden
            />
            {item.size && (
              <span className="hidden sm:inline text-xs text-cream/50 font-mono">
                {item.size}
              </span>
            )}
            <span className="font-mono text-sm text-cream tabular-nums flex-shrink-0">
              ₱{item.price}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
