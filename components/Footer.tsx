import Link from "next/link";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="relative bg-coffee-deep text-cream pt-16 sm:pt-20 lg:pt-24 pb-10 px-4 sm:px-6 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber to-transparent" />

      <div className="relative max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 pb-12 sm:pb-16 border-b border-cream/10">
          <div className="lg:col-span-5">
            <Logo variant="light" className="text-2xl sm:text-3xl mb-5 sm:mb-6" />
            <p className="text-cream/70 leading-relaxed max-w-md text-sm sm:text-base">
              A coworking space and study hub where great coffee meets quiet
              pages. Made with patience in the Philippines.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="font-mono text-xs uppercase tracking-[0.3em] text-amber mb-3">
              The Reading List — Newsletter
            </div>
            <h3 className="font-display text-2xl sm:text-3xl mb-5 sm:mb-6 leading-tight font-semibold">
              New menus, slow recipes, and quiet hours, delivered monthly.
            </h3>
            <form className="flex flex-col sm:flex-row gap-3 max-w-lg">
              <input
                type="email"
                required
                placeholder="your@email.com"
                className="flex-1 bg-transparent border-b border-cream/30 px-2 py-3 text-cream placeholder:text-cream/40 focus:outline-none focus:border-amber transition-colors"
              />
              <button
                type="submit"
                className="bg-amber text-coffee px-6 py-3 font-medium tracking-wide hover:bg-cream transition-colors"
              >
                Subscribe
              </button>
            </form>
            <p className="text-xs text-cream/40 mt-3">
              No spam. Unsubscribe with one click.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 py-12 sm:py-16">
          <FooterCol
            title="Visit"
            links={[
              { label: "About Lib.brew", href: "#about" },
              { label: "The Menu", href: "#menu" },
              { label: "Hours & Location", href: "#visit" },
              { label: "Reserve a Seat", href: "/reserve" },
            ]}
          />
          <FooterCol
            title="The Hub"
            links={[
              { label: "Quiet Hours", href: "#experience" },
              { label: "Wi-Fi & Power", href: "#experience" },
              { label: "Borrow a Book", href: "#experience" },
              { label: "Group Bookings", href: "/reserve" },
            ]}
          />
          <FooterCol
            title="Account"
            links={[
              { label: "Sign In", href: "/login" },
              { label: "Create Account", href: "/signup" },
              { label: "Admin", href: "/admin" },
            ]}
          />
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.3em] text-amber mb-5">
              Follow
            </div>
            <div className="flex gap-3">
              {[
                { label: "Instagram", href: "https://instagram.com/lib.brew" },
                { label: "Facebook", href: "#" },
                { label: "TikTok", href: "#" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 border border-cream/20 flex items-center justify-center text-xs hover:border-amber hover:text-amber transition-colors"
                  aria-label={s.label}
                >
                  {s.label[0]}
                </a>
              ))}
            </div>
            <p className="mt-6 text-cream/60 text-sm">@lib.brew</p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pt-8 border-t border-cream/10 text-xs text-cream/50 font-mono uppercase tracking-widest">
          <div>© {new Date().getFullYear()} Lib.brew · All rights reserved</div>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-amber transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-amber transition-colors">
              Terms
            </Link>
          </div>
          <div className="font-serif italic normal-case tracking-normal text-cream/40">
            &ldquo;Your cozy corner for better focus.&rdquo;
          </div>
        </div>
      </div>

      <div
        aria-hidden
        className="absolute -bottom-16 left-0 right-0 text-center font-display font-black text-cream/[0.03] text-[clamp(8rem,22vw,20rem)] leading-none pointer-events-none select-none tracking-tighter"
      >
        LIB.brew
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <div className="font-mono text-xs uppercase tracking-[0.3em] text-amber mb-5">
        {title}
      </div>
      <ul className="space-y-3">
        {links.map((l) => (
          <li key={l.label}>
            <Link
              href={l.href}
              className="text-cream/80 hover:text-amber transition-colors text-sm"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
