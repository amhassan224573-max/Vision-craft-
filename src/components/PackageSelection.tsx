import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Check, Clapperboard, Film, Sparkles, Video } from 'lucide-react';
import { VIDEO_PACKAGES, VideoPackage } from '../data/packages';
import { AnimatedPrice, MagneticButton, Tilt3DCard } from './MotionPrimitives';

interface PackageSelectionProps {
  selectedPackage: VideoPackage;
  onSelectPackage: (pkg: VideoPackage) => void;
  onProceedToOrder: () => void;
}

function PackageIcon({ iconKey, active }: { iconKey: VideoPackage['iconKey']; active: boolean }) {
  const colorClass = active ? 'text-white' : 'text-[#F97316]';
  switch (iconKey) {
    case 'clapperboard':
      return <Clapperboard className={`h-5 w-5 ${colorClass}`} />;
    case 'film':
      return <Film className={`h-5 w-5 ${colorClass}`} />;
    case 'sparkles':
      return <Sparkles className={`h-5 w-5 ${colorClass}`} />;
    case 'video':
      return <Video className={`h-5 w-5 ${colorClass}`} />;
  }
}

export function PackageSelection({
  selectedPackage,
  onSelectPackage,
  onProceedToOrder,
}: PackageSelectionProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="packages"
      className="relative overflow-hidden bg-[#071224] py-16 sm:py-22 lg:py-28 text-white"
    >
      {/* Dimensional Ambient Stage Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_50%_at_50%_0%,rgba(249,115,22,0.14),transparent_65%),radial-gradient(ellipse_50%_40%_at_85%_85%,rgba(30,64,175,0.18),transparent_65%)]"
      />

      <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 16 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#FB923C]">
              Step 01 · Custom Video Production Tiers
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-white text-dimensional [text-wrap:balance]">
              Select Your Production Package
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              Choose the video volume tailored to your campaign goals. Select any dimensional card
              below to preview your package and proceed to confirmation.
            </p>
          </div>

          <div className="text-xs sm:text-sm text-slate-400 whitespace-nowrap">
            <span>4 Studio Tiers</span>
            <span aria-hidden="true" className="mx-2 text-slate-600">·</span>
            <span className="text-slate-200">Interactive 3D Selection</span>
          </div>
        </motion.div>

        {/* Dimensional 3D Tiltable Package Cards */}
        <div
          role="radiogroup"
          aria-label="Video production packages"
          className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4"
        >
          {VIDEO_PACKAGES.map((pkg, index) => {
            const isSelected = pkg.id === selectedPackage.id;

            const outerBorderClass = isSelected
              ? 'bg-gradient-to-br from-[#FB923C] via-[#F97316] to-[#C2410C] shadow-3d-orange'
              : pkg.featured
              ? 'bg-gradient-to-br from-[#F97316]/75 via-white/25 to-[#1E3A8A]/70 shadow-3d-surface hover:from-[#FB923C] hover:to-[#EA580C]'
              : 'bg-gradient-to-br from-white/25 via-white/10 to-[#1E3A8A]/50 shadow-3d-surface hover:from-[#F97316]/80 hover:via-white/25 hover:to-[#1E3A8A]/70';

            return (
              <Tilt3DCard key={pkg.id} delay={index * 0.06} maxTilt={5}>
                <div
                  className={`h-full rounded-3xl p-[1.5px] transition-all duration-200 ${outerBorderClass}`}
                >
                  <button
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => onSelectPackage(pkg)}
                    className={`group relative flex h-full w-full flex-col justify-between rounded-[22.5px] p-6 text-left backdrop-blur-xl transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white active:scale-[0.99] ${
                      isSelected
                        ? 'bg-gradient-to-b from-[#163057] via-[#0D1E38] to-[#060E1D]'
                        : 'bg-gradient-to-b from-[#0E213E]/95 via-[#09162B]/98 to-[#050C18] hover:from-[#12284A] hover:to-[#071122]'
                    }`}
                  >
                    {/* Dimensional Top Specular Rim */}
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent ${
                        isSelected ? 'via-[#FED7AA]' : 'via-white/35'
                      } to-transparent`}
                    />

                    {/* Subtle Inner Ambient Glow on Selected Card */}
                    {isSelected && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rounded-[22.5px] bg-[radial-gradient(circle_at_50%_0%,rgba(249,115,22,0.18),transparent_60%)]"
                      />
                    )}

                    <div className="relative">
                      {/* Top Metadata & Popular Choice Highlight */}
                      <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                        <span
                          className={
                            pkg.featured || isSelected ? 'text-[#FB923C]' : 'text-slate-400'
                          }
                        >
                          {pkg.code}
                          {pkg.featured ? ' · POPULAR CHOICE' : ''}
                        </span>

                        <span
                          className={`flex h-10 w-10 items-center justify-center rounded-xl border transition-all duration-200 ${
                            isSelected
                              ? 'border-[#FDBA74]/60 bg-gradient-to-br from-[#F97316] to-[#C2410C] shadow-[0_10px_24px_-6px_rgba(249,115,22,0.75)]'
                              : 'border-white/15 bg-white/5 shadow-inner group-hover:border-[#F97316]/60 group-hover:scale-105'
                          }`}
                        >
                          <PackageIcon iconKey={pkg.iconKey} active={isSelected} />
                        </span>
                      </div>

                      {/* Video Quantity */}
                      <div className="mt-5">
                        <span className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white tabular-nums text-dimensional">
                          {pkg.label}
                        </span>
                        <p className="mt-1 text-sm font-semibold text-slate-200">{pkg.tierTitle}</p>
                      </div>

                      <p className="mt-2.5 text-sm leading-relaxed text-slate-300/90">
                        {pkg.summary}
                      </p>

                      {/* Final Total Package Price */}
                      <div className="mt-6 border-y border-white/10 py-4">
                        <span className="block text-xs font-medium text-slate-400">
                          Total Package Price
                        </span>
                        <span
                          className={`mt-1 block font-display text-2xl sm:text-3xl font-bold tracking-tight tabular-nums ${
                            isSelected ? 'text-[#FB923C]' : 'text-white'
                          }`}
                        >
                          {pkg.priceFormatted}
                        </span>
                      </div>

                      {/* Deliverables */}
                      <ul className="mt-5 space-y-2.5">
                        {pkg.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-2.5 text-sm text-slate-200">
                            <Check
                              className={`mt-0.5 h-4 w-4 shrink-0 ${
                                isSelected ? 'text-[#F97316]' : 'text-slate-400'
                              }`}
                              strokeWidth={2.3}
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Selection Indicator Footer */}
                    <div className="relative mt-7 pt-2">
                      <div
                        className={`relative flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-bold tracking-wide transition-all whitespace-nowrap min-h-[46px] ${
                          isSelected
                            ? 'bg-gradient-to-r from-[#EA580C] to-[#F97316] text-white shadow-[0_10px_26px_-6px_rgba(249,115,22,0.75)]'
                            : 'border border-white/15 bg-white/5 text-white group-hover:border-[#F97316]/60 group-hover:bg-white/10'
                        }`}
                      >
                        {isSelected && <Check className="h-4 w-4 shrink-0" strokeWidth={2.5} />}
                        <span>{isSelected ? 'SELECTED PACKAGE' : `SELECT ${pkg.label}`}</span>
                      </div>
                    </div>
                  </button>
                </div>
              </Tilt3DCard>
            );
          })}
        </div>

        {/* Animated Live Selection Summary Bar */}
        <motion.div
          layout
          className="mt-10 rounded-2xl border border-white/20 bg-white p-5 sm:p-6 text-[#040B16] shadow-[0_28px_70px_-20px_rgba(0,0,0,0.65)]"
        >
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-6 sm:gap-10">
              <div>
                <span className="block text-xs font-semibold text-slate-500">
                  Selected Video Quantity
                </span>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={selectedPackage.id}
                    initial={shouldReduceMotion ? undefined : { opacity: 0, y: 6 }}
                    animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                    className="mt-0.5 block font-display text-xl sm:text-2xl font-bold text-[#040B16] tabular-nums"
                  >
                    {selectedPackage.label}
                  </motion.span>
                </AnimatePresence>
              </div>

              <div className="h-10 w-px bg-slate-200 hidden sm:block" aria-hidden="true" />

              <div>
                <span className="block text-xs font-semibold text-slate-500">
                  Final Package Price
                </span>
                <AnimatedPrice
                  value={selectedPackage.priceNumeric}
                  className="mt-0.5 block font-display text-2xl sm:text-3xl font-bold text-[#EA580C]"
                />
              </div>
            </div>

            <MagneticButton
              onClick={onProceedToOrder}
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#EA580C] to-[#F97316] px-6 py-3.5 text-sm font-bold tracking-wide text-white shadow-[0_12px_28px_-8px_rgba(234,88,12,0.55)] transition-all hover:brightness-110 whitespace-nowrap min-h-[48px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#040B16]"
            >
              <span>Confirm My Package</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </MagneticButton>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
