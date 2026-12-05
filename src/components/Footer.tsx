import Link from "next/link";
import { SproutMark } from "./BotanicalDivider";
import { GRADES } from "@/data/grades";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-tan-border bg-sage-wash/75 text-forest">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3 md:items-start">
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <SproutMark className="h-9 w-9 shrink-0" />
              <div>
                <p className="font-serif text-lg font-bold text-forest">
                  Growing Minds
                </p>
                <p className="text-xs font-medium italic text-forest-muted">
                  Growing Knowledge Through Agriculture
                </p>
              </div>
            </Link>
            <p className="mt-3 font-hand text-lg text-sage-dark">
              Growing curious minds, one lesson at a time. 🌱
            </p>
          </div>

          <div>
            <p className="font-serif text-sm font-bold uppercase tracking-wide text-wood">
              Explore Pages
            </p>
            <ul className="mt-2.5 space-y-1.5 text-[15px]">
              <li>
                <Link
                  href="/"
                  className="font-semibold text-forest hover:text-sage-dark hover:underline"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="font-semibold text-forest hover:text-sage-dark hover:underline"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/resources"
                  className="font-semibold text-forest hover:text-sage-dark hover:underline"
                >
                  Resources
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-serif text-sm font-bold uppercase tracking-wide text-wood">
              Grade-Level Libraries
            </p>
            <ul className="mt-2.5 grid grid-cols-2 gap-x-4 gap-y-1.5 text-[15px]">
              {GRADES.map((g) => (
                <li key={g.slug}>
                  <Link
                    href={`/resources/${g.slug}`}
                    className="font-semibold text-forest hover:text-sage-dark hover:underline"
                  >
                    {g.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-tan-border/70 pt-5 text-xs text-forest-muted sm:flex-row">
          <p>
            Growing Minds — Big Ideas Start with Little Seeds! • Created by Alexis Kilpatrick
          </p>
          <p>Elementary Agriculture &amp; Science Classroom Resource Library</p>
        </div>
      </div>
    </footer>
  );
}
