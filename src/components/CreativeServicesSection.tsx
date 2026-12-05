import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowUpRight,
  Film,
  Layers,
  Megaphone,
  Scissors,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { CREATIVE_SERVICES, CreativeService } from '../data/packages';
import { MagneticButton } from './MotionPrimitives';

function ServiceIcon({ name }: { name: CreativeService['iconName'] }) {
  const className = 'h-5 w-5 text-[#F97316]';
  switch (name) {
    case 'sparkles':
      return <Sparkles className={className} />;
    case 'film':
      return <Film className={className} />;
    case 'smartphone':
      return <Smartphone className={className} />;
    case 'megaphone':
      return <Megaphone className={className} />;
    case 'scissors':
      return <Scissors className={className} />;
    case 'layers':
      return <Layers className={className} />;
  }
}

interface CreativeServicesSectionProps {
  onSelectPackagesClick: () => void;
}

export function CreativeServicesSection({
  onSelectPackagesClick,
}: CreativeServicesSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="services" className="bg-white py-16 sm:py-22 lg:py-26 text-[#040B16]">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 16 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end"
        >
          <div className="lg:col-span-7">
            <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#EA580C]">
              Creative Capabilities · Studio Craft
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-[#040B16] [text-wrap:balance]">
              Creative Services Built for Modern Brands
            </h2>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <p className="text-sm sm:text-base leading-relaxed text-slate-600 lg:ml-auto lg:max-w-md">
              Every video production tier combines commercial direction, refined post-production,
              and modern visual branding tailored to your audience.
            </p>
          </div>
        </motion.div>

        {/* Asymmetric Bento Service Cards */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
          {CREATIVE_SERVICES.map((service, idx) => {
            const isMarquee = idx === 0 || idx === 5;
            const colSpan = isMarquee ? 'lg:col-span-6' : 'lg:col-span-3';

            return (
              <motion.article
                key={service.index}
                initial={shouldReduceMotion ? undefined : { opacity: 0, y: 18 }}
                whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                className={`${colSpan} group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 sm:p-7 transition-all duration-200 hover:border-[#EA580C]/55 hover:shadow-[0_18px_40px_-20px_rgba(7,18,36,0.2)]`}
              >
                {/* Top subtle gradient accent sweep on hover */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#EA580C]/0 to-transparent transition-all duration-200 group-hover:via-[#EA580C]"
                />

                <div className="flex items-center justify-between gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#071224] text-white shadow-sm transition-transform duration-200 group-hover:scale-105 shrink-0">
                    <ServiceIcon name={service.iconName} />
                  </span>
                  <span className="text-xs font-bold text-slate-400 tabular-nums">
                    {service.index}.
                  </span>
                </div>

                <p className="mt-5 text-xs font-semibold text-[#EA580C]">{service.subtitle}</p>
                <h3 className="mt-1 text-lg sm:text-xl font-bold tracking-tight text-[#040B16]">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {service.description}
                </p>
              </motion.article>
            );
          })}
        </div>

        {/* Studio Action Callout */}
        <div className="mt-12 rounded-3xl p-[1.5px] bg-gradient-to-r from-[#EA580C]/60 via-[#1E3A8A]/40 to-[#071224]">
          <div className="flex flex-col items-start justify-between gap-5 rounded-[22.5px] bg-[#071224] p-6 sm:flex-row sm:items-center sm:p-8 text-white">
            <div>
              <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight">
                Ready to produce your next campaign with VISIONCRAFT STUDIO?
              </h3>
              <p className="mt-1.5 text-sm text-slate-300">
                Choose 5, 10, 15, or 20 videos and dispatch your order directly via WhatsApp.
              </p>
            </div>
            <MagneticButton
              onClick={onSelectPackagesClick}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#EA580C] to-[#F97316] px-6 py-3.5 text-sm font-bold text-white shadow-[0_10px_24px_-8px_rgba(249,115,22,0.6)] transition-all hover:brightness-110 whitespace-nowrap shrink-0 min-h-[46px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>Select a Package</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" />
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
}
