import Link from "next/link";
import { Logo } from "@/components/Logo";
import { FloorPlan } from "@/components/FloorPlan";

export default function ReservePage() {
  return (
    <main className="min-h-screen bg-cream-light px-4 sm:px-6 py-10 sm:py-14">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8 sm:mb-10">
          <Link href="/" className="inline-block">
            <Logo className="text-2xl sm:text-3xl" />
          </Link>
          <Link
            href="/"
            className="text-xs sm:text-sm font-mono uppercase tracking-widest text-coffee/60 hover:text-amber transition-colors"
          >
            ← Back home
          </Link>
        </div>

        <div className="text-center mb-10 sm:mb-14">
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-amber">
            Reserve a Seat
          </span>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl text-coffee mt-4 leading-[0.95] font-semibold">
            Pick your table.
          </h1>
          <p className="font-serif italic text-coffee/70 text-base sm:text-lg mt-3 normal-case">
            Coffee · Community · Craft
          </p>
        </div>

        <FloorPlan />
      </div>
    </main>
  );
}
