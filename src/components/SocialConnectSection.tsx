import { ArrowUpRight } from 'lucide-react';
import {
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  WHATSAPP_BASE_URL,
  WHATSAPP_DISPLAY_NUMBER,
} from '../data/packages';
import { Tilt3DCard } from './MotionPrimitives';
import { InstagramIcon, WhatsAppIcon } from './SocialIcons';

export function SocialConnectSection() {
  return (
    <section
      id="connect"
      className="relative overflow-hidden bg-[#071224] py-16 sm:py-22 text-white border-t border-white/10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_25%_50%,rgba(22,163,74,0.10),transparent_60%),radial-gradient(ellipse_60%_50%_at_75%_50%,rgba(249,115,22,0.14),transparent_60%)]"
      />

      <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#FB923C]">
            Direct Studio Channels
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-dimensional [text-wrap:balance]">
            Connect Directly With VISIONCRAFT STUDIO
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-300">
            Start a direct WhatsApp conversation for custom briefs or explore our latest creative
            reels and visual productions on Instagram.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* WhatsApp Card */}
          <Tilt3DCard delay={0} maxTilt={4}>
            <a
              href={WHATSAPP_BASE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex h-full flex-col justify-between rounded-3xl p-[1.5px] bg-gradient-to-br from-emerald-400/50 via-white/15 to-emerald-600/30 shadow-3d-surface transition-shadow hover:shadow-[0_24px_55px_-15px_rgba(16,185,129,0.38)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <div className="flex h-full flex-col justify-between rounded-[22.5px] bg-[#0B192E]/95 p-6 sm:p-8 backdrop-blur-xl">
                <div className="flex items-start justify-between gap-4">
                  <span className="flex h-13 w-13 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-400 border border-emerald-400/30 transition-transform duration-200 group-hover:scale-105 shrink-0">
                    <WhatsAppIcon className="h-7 w-7" />
                  </span>
                  <span className="text-xs font-semibold text-emerald-400">WhatsApp Direct</span>
                </div>

                <div className="mt-6">
                  <p className="text-xs font-medium text-slate-400">Official Studio Number</p>
                  <h3 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-white tabular-nums">
                    {WHATSAPP_DISPLAY_NUMBER}
                  </h3>
                  <p className="mt-2 text-sm text-slate-300">
                    Instant consultation for video packages, production timelines, and brand briefs.
                  </p>
                </div>

                <div className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3.5 text-sm font-bold text-white transition-colors group-hover:bg-emerald-500 min-h-[48px]">
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  <span>Let&apos;s Talk</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </a>
          </Tilt3DCard>

          {/* Instagram Card */}
          <Tilt3DCard delay={0.08} maxTilt={4}>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex h-full flex-col justify-between rounded-3xl p-[1.5px] bg-gradient-to-br from-[#F97316]/75 via-pink-500/45 to-purple-500/40 shadow-3d-surface transition-shadow hover:shadow-[0_24px_55px_-15px_rgba(249,115,22,0.42)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <div className="flex h-full flex-col justify-between rounded-[22.5px] bg-[#0B192E]/95 p-6 sm:p-8 backdrop-blur-xl">
                <div className="flex items-start justify-between gap-4">
                  <span className="flex h-13 w-13 items-center justify-center rounded-2xl bg-gradient-to-br from-[#F97316]/20 via-pink-500/20 to-purple-500/20 text-[#FB923C] border border-[#F97316]/35 transition-transform duration-200 group-hover:scale-105 shrink-0">
                    <InstagramIcon className="h-7 w-7" />
                  </span>
                  <span className="text-xs font-semibold text-[#FB923C]">Instagram Showcase</span>
                </div>

                <div className="mt-6">
                  <p className="text-xs font-medium text-slate-400">Official Studio Profile</p>
                  <h3 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                    {INSTAGRAM_HANDLE}
                  </h3>
                  <p className="mt-2 text-sm text-slate-300">
                    View recent AI commercials, motion edits, and creative visual showcases.
                  </p>
                </div>

                <div className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#EA580C] via-[#F97316] to-pink-600 px-5 py-3.5 text-sm font-bold text-white transition-all group-hover:brightness-110 min-h-[48px]">
                  <InstagramIcon className="h-4 w-4 shrink-0" />
                  <span>Explore Our Instagram</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </a>
          </Tilt3DCard>
        </div>
      </div>
    </section>
  );
}
