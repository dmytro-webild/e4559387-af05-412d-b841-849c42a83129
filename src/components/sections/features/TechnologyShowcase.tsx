import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  Activity,
  ArrowRight,
  Box,
  Camera,
  Check,
  Eye,
  ScanLine,
  Search,
  Waves,
  Zap,
} from "lucide-react";
import EraTitle from "@/components/kit/EraTitle";
import Media from "@/components/kit/Media";
import Reveal from "@/components/kit/Reveal";
import { CLINIC_INFO, type SiteContent, type TechIconKey } from "@/data/clinicContent";

type TechnologyShowcaseProps = {
  content: SiteContent["technology"];
};

const EASE: [number, number, number, number] = [0.25, 1, 0.5, 1];

const TECH_ICON_MAP: Record<TechIconKey, typeof ScanLine> = {
  waves: Waves,
  scan: ScanLine,
  camera: Camera,
  search: Search,
  eye: Eye,
  activity: Activity,
  zap: Zap,
  box: Box,
};

export default function TechnologyShowcase({ content }: TechnologyShowcaseProps) {
  const reduce = useReducedMotion();
  const [activeId, setActiveId] = useState(content.items[0]?.id ?? "");
  const activeItem =
    content.items.find((item) => item.id === activeId) ?? content.items[0];

  if (!activeItem) return null;

  return (
    <section
      id="our-technology"
      aria-label={content.title}
      className="relative bg-background py-[var(--section-space)] text-foreground scroll-mt-12"
    >
      <div className="mx-auto grid w-[var(--container)] grid-cols-1 gap-[clamp(3rem,6vw,5.5rem)] lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
        <div className="flex flex-col items-start gap-[clamp(1.75rem,3vw,2.5rem)]">
          <div className="flex flex-col items-start gap-4">
            <Reveal
              as="p"
              variant="fade"
              className="font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-accent"
            >
              {content.eyebrow}
            </Reveal>
            <EraTitle
              text={content.title}
              script={content.script}
              align="left"
              className="text-[length:var(--text-h2)] lg:text-[length:clamp(2.5rem,1.4rem+3.2vw,4.25rem)]"
              scriptClassName="text-[length:clamp(2.25rem,1.5rem+2.2vw,3.5rem)]"
            />
            <Reveal
              as="p"
              variant="up"
              delay={0.08}
              className="max-w-[38rem] text-[length:var(--text-body)] leading-[1.65] text-muted-foreground"
            >
              {content.intro}
            </Reveal>
          </div>

          <ul className="flex w-full flex-col border-t border-border">
            {content.items.map((item) => {
              const Icon = TECH_ICON_MAP[item.icon];
              const isActive = item.id === activeItem.id;
              return (
                <li key={item.id} className="border-b border-border">
                  <button
                    type="button"
                    onClick={() => setActiveId(item.id)}
                    aria-pressed={isActive}
                    className={`flex w-full cursor-pointer items-start gap-4 py-4 text-left transition-colors duration-300 ${
                      isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${
                        isActive
                          ? "border-accent bg-accent text-white"
                          : "border-border bg-card text-accent"
                      }`}
                    >
                      {isActive ? (
                        <Check className="size-4" aria-hidden="true" />
                      ) : (
                        <Icon className="size-4" aria-hidden="true" />
                      )}
                    </span>
                    <span className="flex flex-1 flex-col gap-0.5">
                      <span className="flex items-baseline justify-between gap-4">
                        <span className="font-serif text-[length:clamp(1.25rem,1.05rem+0.8vw,1.75rem)] uppercase leading-[1.05] text-foreground">
                          {item.title}
                        </span>
                        <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground tabular-nums">
                          {item.number}
                        </span>
                      </span>
                      <span className="text-[length:var(--text-small)] leading-[1.45] text-muted-foreground">
                        {item.summary}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="flex flex-col items-start gap-4">
            <p className="max-w-[38rem] text-[length:var(--text-small)] leading-[1.5] text-muted-foreground">
              {content.note}
            </p>
            <a
              href={CLINIC_INFO.appointmentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <span className="btn-label inline-flex items-center gap-2">
                {content.ctaText}
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </span>
            </a>
          </div>
        </div>

        <div className="flex flex-col border border-border bg-card/50 p-2.5 lg:sticky lg:top-28">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-image)] bg-card">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.id}
                initial={reduce ? { opacity: 1 } : { opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0 }}
                transition={{ duration: reduce ? 0 : 0.45, ease: EASE }}
                className="absolute inset-0"
              >
                <Media
                  src={activeItem.imageSrc}
                  alt={activeItem.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="size-full object-cover"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeItem.id}
              initial={reduce ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: reduce ? 0 : 0.35, ease: EASE }}
              className="flex flex-col gap-3 p-[clamp(1.25rem,2.5vw,2rem)]"
            >
              <p className="font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-accent">
                {activeItem.number} · {activeItem.title}
              </p>
              <p className="text-[length:var(--text-body)] leading-[1.6] text-foreground/90">
                {activeItem.detail}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
