import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { MagneticButton } from './MotionPrimitives';
import { VisionCraftEmblem } from './VisionCraftEmblem';

interface NavbarProps {
  onSelectPackagesClick: () => void;
}

const NAV_LINKS = [
  { label: 'Packages', href: '#packages' },
  { label: 'Services', href: '#services' },
  { label: 'Confirm Order', href: '#order-confirmation' },
  { label: 'Connect', href: '#connect' },
];

export function Navbar({ onSelectPackagesClick }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#040B16]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Custom-shaped V Emblem + Single-line Brand Wordmark (No square/rect box) */}
        <a
          href="#top"
          className="group flex items-center gap-2.5 whitespace-nowrap shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
        >
          <VisionCraftEmblem className="h-8 w-8 transition-transform duration-200 group-hover:scale-105" />
          <span className="font-display text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0">
            VISIONCRAFT STUDIO
          </span>
        </a>

        {/* Zone 2: 4 Clean Single-Line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 transition-colors hover:text-white hover:underline underline-offset-4 decoration-[#F97316] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] rounded"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden sm:block">
            <MagneticButton
              onClick={onSelectPackagesClick}
              className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-[#EA580C] to-[#F97316] px-4 py-2 text-xs font-semibold text-white shadow-[0_6px_20px_-6px_rgba(249,115,22,0.6)] transition-all hover:brightness-110 whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Explore Packages
            </MagneticButton>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex md:hidden items-center justify-center rounded-xl border border-white/15 bg-white/5 p-2 text-slate-200 hover:bg-white/10 min-h-[44px] min-w-[44px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#040B16]/95 backdrop-blur-xl px-4 py-4">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1.5">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3.5 py-3 text-sm font-medium text-slate-200 hover:bg-white/10 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onSelectPackagesClick();
              }}
              className="mt-2 w-full rounded-xl bg-gradient-to-r from-[#EA580C] to-[#F97316] px-4 py-3 text-sm font-semibold text-white transition-all hover:brightness-110 cursor-pointer min-h-[44px]"
            >
              Explore Our Packages
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
