import * as React from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface NavItem {
  label: string;
  href: string;
}

const navItems: NavItem[] = [
  { label: "Masalah", href: "/#masalah" },
  { label: "Solusi", href: "/#solusi" },
  { label: "Harga", href: "/#harga" },
  { label: "FAQ", href: "/#faq" },
];

const WHATSAPP_PROJECT_URL =
  "https://wa.me/6288277450792?text=Halo%20Tanscale%2C%20saya%20ingin%20mulai%20diskusi%20proyek%20untuk%20toko%20saya.";

interface NavbarProps {
  activePath?: string;
}

export function Navbar({ activePath = "/" }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-[#050505]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Wordmark */}
        <a
          href="/"
          className="group inline-flex items-center gap-2 text-sm font-semibold tracking-tight text-white"
        >
          <span className="flex size-7 items-center justify-center rounded-lg border border-white/15 bg-neutral-900 transition-colors group-hover:border-white/30">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="size-3.5 text-white"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
            >
              <path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4" />
            </svg>
          </span>
          <span className="font-display text-[15px] tracking-[0.04em] uppercase">
            Tanscale
          </span>
        </a>

        {/* Centered Pill Navigation (matching reference) */}
        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-1 rounded-full border border-white/10 bg-neutral-950/90 p-1 md:flex"
        >
          {navItems.map((item, idx) => {
            const isActive = activePath === "/" && idx === 0;

            return (
              <a
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-full px-4 py-1.5 text-xs font-medium transition-colors",
                  isActive
                    ? "bg-white text-neutral-950"
                    : "text-neutral-400 hover:bg-white/[0.06] hover:text-white"
                )}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right CTA */}
        <div className="hidden items-center gap-3 md:flex">
          <Button asChild size="sm" className="h-9 px-5 text-xs font-semibold">
            <a
              href={WHATSAPP_PROJECT_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Mulai Proyek
            </a>
          </Button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
          className="inline-flex size-10 items-center justify-center rounded-full border border-white/12 bg-neutral-900 text-neutral-200 hover:text-white md:hidden cursor-pointer"
        >
          {mobileOpen ? (
            <X className="size-4" aria-hidden="true" />
          ) : (
            <Menu className="size-4" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Navigasi seluler"
          className="border-t border-white/10 bg-[#080809] px-4 pb-5 pt-3 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-xl px-3.5 py-2.5 text-sm font-medium text-neutral-300 transition-colors hover:bg-white/[0.06] hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-3 border-t border-white/10 pt-3">
            <Button asChild className="w-full">
              <a
                href={WHATSAPP_PROJECT_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
              >
                Mulai Proyek
              </a>
            </Button>
          </div>
        </nav>
      )}
    </header>
  );
}
