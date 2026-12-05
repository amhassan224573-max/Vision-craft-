import {
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  WHATSAPP_BASE_URL,
  WHATSAPP_DISPLAY_NUMBER,
} from '../data/packages';
import { InstagramIcon, WhatsAppIcon } from './SocialIcons';
import { VisionCraftEmblem } from './VisionCraftEmblem';

export function Footer() {
  return (
    <footer
      id="footer"
      className="border-t border-white/10 bg-[#040B16] text-white"
    >
      <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-center">
          {/* Brand Block with Custom V Emblem (No Box) */}
          <div className="md:col-span-6">
            <div className="flex items-center gap-4">
              <VisionCraftEmblem className="h-12 w-12" showHalo />
              <div>
                <p className="font-display text-2xl font-bold tracking-tight text-white">
                  VISIONCRAFT STUDIO
                </p>
                <p className="mt-0.5 text-sm font-medium text-[#FB923C]">
                  Creative Video Production
                </p>
              </div>
            </div>

            <p className="mt-4 font-display text-base italic text-slate-200">
              &ldquo;Creative Vision. Powerful Impact.&rdquo;
            </p>
          </div>

          {/* Navigation & Dual Social Contacts */}
          <div className="md:col-span-6 flex flex-col gap-5 md:items-end">
            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center gap-6 text-sm text-slate-300"
            >
              <a
                href="#packages"
                className="hover:text-white transition-colors whitespace-nowrap hover:underline underline-offset-4 decoration-[#F97316]"
              >
                Packages
              </a>
              <a
                href="#services"
                className="hover:text-white transition-colors whitespace-nowrap hover:underline underline-offset-4 decoration-[#F97316]"
              >
                Services
              </a>
              <a
                href="#order-confirmation"
                className="hover:text-white transition-colors whitespace-nowrap hover:underline underline-offset-4 decoration-[#F97316]"
              >
                Confirm Order
              </a>
              <a
                href="#connect"
                className="hover:text-white transition-colors whitespace-nowrap hover:underline underline-offset-4 decoration-[#F97316]"
              >
                Connect
              </a>
            </nav>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={WHATSAPP_BASE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-xl border border-white/15 bg-[#071224] px-4 py-2.5 text-xs sm:text-sm font-medium text-white transition-all hover:-translate-y-0.5 hover:border-emerald-400/60 hover:bg-[#0D1F3A] whitespace-nowrap min-h-[44px]"
              >
                <WhatsAppIcon className="h-4 w-4 text-emerald-400 shrink-0" />
                <span className="font-semibold tabular-nums">{WHATSAPP_DISPLAY_NUMBER}</span>
              </a>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-xl border border-white/15 bg-[#071224] px-4 py-2.5 text-xs sm:text-sm font-medium text-white transition-all hover:-translate-y-0.5 hover:border-[#F97316]/70 hover:bg-[#0D1F3A] whitespace-nowrap min-h-[44px]"
              >
                <InstagramIcon className="h-4 w-4 text-[#FB923C] shrink-0" />
                <span className="font-semibold">{INSTAGRAM_HANDLE}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-xs text-slate-400">
          <span>© {new Date().getFullYear()} VISIONCRAFT STUDIO. All rights reserved.</span>
          <span>Creative Vision. Powerful Impact.</span>
        </div>
      </div>
    </footer>
  );
}
