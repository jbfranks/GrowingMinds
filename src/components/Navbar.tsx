"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, Search, X } from "lucide-react";
import { SproutMark } from "./BotanicalDivider";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/resources", label: "Resources" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-tan-border/80 bg-cream/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex items-center gap-3 rounded-lg pr-2 transition-opacity hover:opacity-90"
        >
          <SproutMark className="h-10 w-10 shrink-0 transition-transform duration-200 group-hover:scale-105" />
          <div className="leading-tight">
            <span className="block font-serif text-xl font-bold text-forest sm:text-2xl">
              Growing Minds
            </span>
            <span className="hidden text-xs font-medium italic text-forest-muted sm:block">
              Growing Knowledge Through Agriculture
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-2 md:flex"
        >
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-4 py-1.5 text-[15px] font-semibold transition-colors ${
                  active
                    ? "bg-sage text-paper shadow-xs"
                    : "text-forest hover:bg-sage-soft/70 hover:text-forest"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/resources#search"
            aria-label="Search lessons and topics"
            title="Search lessons & topics"
            className="ml-1 inline-flex items-center gap-1.5 rounded-full border border-tan-border bg-paper px-3 py-1.5 text-sm font-semibold text-forest-muted transition-colors hover:border-sage hover:bg-sage-soft/50 hover:text-forest"
          >
            <Search className="h-4 w-4 text-sage-dark" aria-hidden="true" />
            <span className="hidden lg:inline">Find Lesson</span>
          </Link>
        </nav>

        {/* Mobile Menu Toggle */}
        <div className="flex items-center gap-2 md:hidden">
          <Link
            href="/resources#search"
            aria-label="Search resources"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-tan-border bg-paper text-forest hover:bg-sage-soft/60"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-tan-border bg-paper text-forest hover:bg-sage-soft/60"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-tan-border/70 bg-paper px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1.5">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-4 py-2.5 text-base font-semibold transition-colors ${
                    active
                      ? "bg-sage text-paper"
                      : "text-forest hover:bg-sage-soft/60"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
