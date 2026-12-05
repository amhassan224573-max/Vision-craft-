import { useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { ArrowDownRight, Film, Play, Sparkles } from 'lucide-react';
import { MagneticButton } from './MotionPrimitives';
import { VisionCraftEmblem } from './VisionCraftEmblem';

interface HeroSectionProps {
  onExplorePackages: () => void;
}

export function HeroSection({ onExplorePackages }: HeroSectionProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const springTiltX = useSpring(tiltX, { stiffness: 160, damping: 22, mass: 0.6 });
  const springTiltY = useSpring(tiltY, { stiffness: 160, damping: 22, mass: 0.6 });

  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || e.pointerType !== 'mouse' || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    tiltX.set(-py * 16);
    tiltY.set(px * 18);
  };

  const handleStagePointerLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  const fadeUp = (delay: number) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.52, delay, ease: [0.16, 1, 0.3, 1] as const },
        };

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#040B16] text-white border-b border-white/10"
    >
      {/* Volumetric Gradient Lighting & Perspective Floor Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_76%_35%,rgba(249,115,22,0.20),transparent_62%),radial-gradient(ellipse_60%_55%_at_14%_80%,rgba(29,78,216,0.28),transparent_62%),radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.05),transparent_50%)]"
      />

      {/* Subtle 3D Tilted Architectural Floor Plane */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-64 opacity-[0.14]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.22) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          transform: 'perspective(900px) rotateX(62deg) scale(1.45)',
          transformOrigin: 'bottom center',
          maskImage: 'linear-gradient(to top, black 10%, transparent 90%)',
        }}
      />

      <div className="relative mx-auto max-w-[1200px] px-4 py-12 sm:px-6 sm:py-18 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Dimensional Agency Identity & Headline */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <motion.div
              {...fadeUp(0)}
              className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs sm:text-sm font-semibold tracking-wider text-slate-300"
            >
              <span className="text-[#FB923C]">VISIONCRAFT STUDIO</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="font-medium tracking-normal text-slate-300">
                Creative Video Production
              </span>
            </motion.div>

            <motion.h1
              {...fadeUp(0.08)}
              className="mt-5 font-display text-[clamp(2.2rem,4.4vw,4rem)] font-bold leading-[1.06] tracking-tight text-white text-dimensional [text-wrap:balance]"
            >
              We Turn Creative Visions Into{' '}
              <span className="bg-gradient-to-r from-white via-[#FED7AA] to-[#F97316] bg-clip-text text-transparent">
                Powerful Visual Experiences.
              </span>
            </motion.h1>

            <motion.p
              {...fadeUp(0.16)}
              className="mt-6 max-w-[56ch] text-base sm:text-lg leading-relaxed text-slate-300"
            >
              Premium AI Video Advertisements, Creative Branding &amp; Cinematic Visual Production.
            </motion.p>

            <motion.div
              {...fadeUp(0.24)}
              className="mt-8 sm:mt-10 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 sm:gap-4"
            >
              <MagneticButton
                onClick={onExplorePackages}
                className="group inline-flex w-full sm:w-auto items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#EA580C] to-[#F97316] px-7 py-4 text-sm font-bold tracking-wide text-white shadow-[0_16px_38px_-10px_rgba(249,115,22,0.7)] transition-all hover:brightness-110 whitespace-nowrap shrink-0 min-h-[52px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>EXPLORE OUR PACKAGES</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </MagneticButton>

              <a
                href="#services"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl border border-white/15 bg-white/5 px-6 py-4 text-sm font-medium text-slate-200 backdrop-blur-md transition-colors hover:border-white/35 hover:bg-white/10 hover:text-white whitespace-nowrap shrink-0 min-h-[52px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
              >
                <Play className="h-3.5 w-3.5 text-[#F97316]" />
                <span>Creative Services</span>
              </a>
            </motion.div>

            {/* Studio Craft Focus Strip */}
            <motion.div
              {...fadeUp(0.32)}
              className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-6 text-xs text-slate-400"
            >
              <span className="inline-flex items-center gap-2 text-slate-300">
                <Sparkles className="h-3.5 w-3.5 text-[#F97316]" />
                <span>AI Commercial Production</span>
              </span>
              <span aria-hidden="true" className="text-slate-700">/</span>
              <span className="inline-flex items-center gap-2 text-slate-300">
                <Film className="h-3.5 w-3.5 text-[#F97316]" />
                <span>Cinematic Brand Visuals</span>
              </span>
              <span aria-hidden="true" className="text-slate-700">/</span>
              <span className="text-slate-300">Direct WhatsApp Dispatch</span>
            </motion.div>
          </div>

          {/* Right Column: Immersive 3D Spatial Emblem Stage (No Square or Rectangular Box) */}
          <motion.div
            {...fadeUp(0.14)}
            className="lg:col-span-5 flex items-center justify-center"
          >
            <div
              ref={stageRef}
              onPointerMove={handleStagePointerMove}
              onPointerLeave={handleStagePointerLeave}
              className="perspective-1200 relative flex h-[300px] sm:h-[380px] lg:h-[440px] w-full max-w-[440px] items-center justify-center select-none"
            >
              <motion.div
                style={
                  shouldReduceMotion
                    ? undefined
                    : {
                        rotateX: springTiltX,
                        rotateY: springTiltY,
                        transformStyle: 'preserve-3d',
                      }
                }
                className="preserve-3d relative flex h-full w-full flex-col items-center justify-center"
              >
                {/* Back Depth Plane: Ambient Volumetric Halo */}
                <div
                  aria-hidden="true"
                  style={{ transform: 'translateZ(-70px)' }}
                  className="pointer-events-none absolute h-72 w-72 sm:h-88 sm:w-88 rounded-full bg-[radial-gradient(circle,rgba(249,115,22,0.26)_0%,rgba(29,78,216,0.18)_48%,transparent_72%)] blur-2xl"
                />

                {/* Mid Depth Plane: 3D Tilted Orbital Light Rings */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute h-64 w-64 sm:h-80 sm:w-80 rounded-full border border-[#FB923C]/35 animate-orbit-3d"
                />
                <div
                  aria-hidden="true"
                  style={{ transform: 'rotateX(70deg) rotateY(20deg)' }}
                  className="pointer-events-none absolute h-52 w-52 sm:h-68 sm:w-68 rounded-full border border-white/15"
                />

                {/* Subtle Floating Geometric Depth Accents */}
                <div
                  aria-hidden="true"
                  style={{ transform: 'translateZ(48px)' }}
                  className="pointer-events-none absolute right-6 top-8 sm:right-8 sm:top-10 h-11 w-11 rounded-full border border-white/20 bg-white/5 backdrop-blur-md animate-studio-float flex items-center justify-center shadow-lg"
                >
                  <Sparkles className="h-4 w-4 text-[#FB923C]" />
                </div>

                <div
                  aria-hidden="true"
                  style={{ transform: 'translateZ(36px)' }}
                  className="pointer-events-none absolute left-6 bottom-16 sm:left-8 sm:bottom-20 h-10 w-10 rounded-full border border-[#F97316]/30 bg-[#0D1F3A]/80 backdrop-blur-md animate-studio-float-reverse flex items-center justify-center shadow-lg"
                >
                  <Film className="h-4 w-4 text-white/90" />
                </div>

                {/* Foreground Focal Plane: Free-Floating Custom 3D V Emblem */}
                <div className="preserve-3d animate-emblem-3d flex flex-col items-center">
                  <VisionCraftEmblem
                    className="h-40 w-40 sm:h-52 sm:w-52 lg:h-60 lg:w-60"
                    showHalo
                  />
                  <div className="mt-2 text-center">
                    <p className="font-display text-lg sm:text-xl font-bold tracking-[0.18em] text-white text-dimensional">
                      VISIONCRAFT
                    </p>
                    <p className="mt-0.5 text-[11px] sm:text-xs font-semibold tracking-[0.38em] text-[#FB923C]">
                      STUDIO
                    </p>
                  </div>
                </div>

                {/* Realistic Cast Floor Shadow Below Floating Emblem */}
                <div
                  aria-hidden="true"
                  style={{ transform: 'translateZ(-40px) rotateX(78deg)' }}
                  className="pointer-events-none mt-4 h-8 w-44 sm:w-56 rounded-full bg-[#F97316]/25 blur-xl"
                />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
