import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  AlignCenter,
  Anchor,
  ArrowRight,
  Check,
  ChevronDown,
  Droplets,
  HeartPulse,
  Phone,
  ShieldCheck,
  Smile,
  Sparkles,
} from "lucide-react";
import EraTitle from "@/components/kit/EraTitle";
import EraArchWindow from "@/components/kit/EraArchWindow";
import Media from "@/components/kit/Media";
import Reveal from "@/components/kit/Reveal";
import type {
  DentalService,
  ServiceCategoryKey,
  ServiceIconKey,
  SiteContent,
} from "@/data/rivauneContent";
import { CLINIC_INFO } from "@/data/rivauneContent";

type ServicesShowcaseProps = {
  content: SiteContent["servicesShowcase"];
  onSelectService?: (serviceTitle: string) => void;
};

const EASE: [number, number, number, number] = [0.25, 1, 0.5, 1];

const ICON_MAP: Record<ServiceIconKey, typeof ShieldCheck> = {
  shield: ShieldCheck,
  sparkles: Sparkles,
  anchor: Anchor,
  smile: Smile,
  align: AlignCenter,
  heart: HeartPulse,
  droplets: Droplets,
  phone: Phone,
};

function ServiceCard({
  service,
  expanded,
  onToggle,
  content,
  onSelectService,
}: {
  service: DentalService;
  expanded: boolean;
  onToggle: () => void;
  content: SiteContent["servicesShowcase"];
  onSelectService?: (serviceTitle: string) => void;
}) {
  const reduce = useReducedMotion();
  const Icon = ICON_MAP[service.icon];
  const panelId = `service-panel-${service.id}`;

  const handleBookClick = () => {
    onSelectService?.(service.title);
  };

  if (service.isEmergency) {
    return (
      <article
        id={service.id}
        className="lg:col-span-2 bg-deep text-deep-foreground border border-deep p-[clamp(1.75rem,4vw,3.5rem)] scroll-mt-24"
      >
        <div className="grid grid-cols-1 gap-[clamp(2rem,4vw,3.5rem)] lg:grid-cols-[1.25fr_0.9fr] lg:items-center">
          <div className="flex flex-col gap-6">
            <div className="flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center gap-2 rounded-full border border-deep-foreground/35 px-4 py-1.5 text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] font-mono">
                <Phone className="size-3.5" aria-hidden="true" />
                {content.emergencyBadge}
              </span>
              <span className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-deep-foreground/65 tabular-nums font-mono">
                {service.number}
              </span>
            </div>

            <div className="flex flex-col gap-3">
              <h3 className="text-[length:var(--text-h2)] uppercase leading-[0.95] tracking-[var(--heading-tracking)] text-deep-foreground">
                {service.title}
              </h3>
              <p className="max-w-[40rem] text-[length:var(--text-body-lg)] leading-[1.55] text-deep-foreground/85">
                {service.shortDescription}
              </p>
            </div>

            {service.emergencySymptoms && service.emergencySymptoms.length > 0 && (
              <ul className="grid grid-cols-1 gap-x-8 gap-y-2.5 sm:grid-cols-2">
                {service.emergencySymptoms.map((symptom) => (
                  <li
                    key={symptom}
                    className="flex items-center gap-2.5 text-[length:var(--text-small)] text-deep-foreground/90"
                  >
                    <span className="flex size-5 shrink-0 items-center justify-center rounded-full border border-deep-foreground/30 text-accent-foreground">
                      <Check className="size-3" aria-hidden="true" />
                    </span>
                    {symptom}
                  </li>
                ))}
              </ul>
            )}

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-flex min-h-[3rem] items-center justify-center gap-3 rounded-full bg-deep-foreground px-7 py-3 font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[0.14em] text-deep transition-opacity duration-300 hover:opacity-90"
              >
                <Phone className="size-4" aria-hidden="true" />
                <span>{CLINIC_INFO.phoneDisplay}</span>
              </a>
              <a
                href="#contact-plum-form"
                onClick={handleBookClick}
                className="inline-flex min-h-[3rem] items-center justify-center gap-2 rounded-full border border-deep-foreground/55 px-7 py-3 font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[0.14em] text-deep-foreground transition-colors duration-300 hover:bg-deep-foreground/15"
              >
                <span>{service.ctaText}</span>
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </a>
            </div>

            <button
              type="button"
              onClick={onToggle}
              aria-expanded={expanded}
              aria-controls={panelId}
              className="mt-1 inline-flex w-fit cursor-pointer items-center gap-2 font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-deep-foreground/80 transition-colors hover:text-deep-foreground"
            >
              <span>{expanded ? content.collapseLabel : content.expandLabel}</span>
              <ChevronDown
                className={`size-4 transition-transform duration-300 ${expanded ? "rotate-180" : ""}`}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence initial={false}>
              {expanded && (
                <motion.div
                  id={panelId}
                  initial={reduce ? { opacity: 1 } : { height: 0, opacity: 0 }}
                  animate={reduce ? { opacity: 1 } : { height: "auto", opacity: 1 }}
                  exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  transition={{ duration: reduce ? 0 : 0.45, ease: EASE }}
                  className="overflow-hidden"
                >
                  <div className="flex flex-col gap-5 border-t border-deep-foreground/20 pt-6">
                    <p className="max-w-[44rem] text-[length:var(--text-body)] leading-[1.6] text-deep-foreground/85">
                      {service.expandedIntro}
                    </p>
                    <div>
                      <p className="mb-3 font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-deep-foreground/65">
                        {content.benefitsLabel}
                      </p>
                      <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {service.benefits.map((benefit) => (
                          <li
                            key={benefit}
                            className="flex items-start gap-2.5 text-[length:var(--text-small)] leading-[1.5] text-deep-foreground/90"
                          >
                            <Check className="mt-0.5 size-4 shrink-0 text-accent-foreground" aria-hidden="true" />
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <p className="text-[length:var(--text-small)] leading-[1.5] text-deep-foreground/75">
                      <span className="font-semibold text-deep-foreground">{content.emergencyCallLabel}:</span>{" "}
                      {content.emergencyNote}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="border border-deep-foreground/20 p-2">
            <EraArchWindow className="aspect-[4/3] w-full rounded-[var(--radius-image)] lg:aspect-[5/4]">
              <Media
                src={service.imageSrc}
                alt={service.imageAlt}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 size-full object-cover"
              />
            </EraArchWindow>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      id={service.id}
      className="flex flex-col border border-border bg-background transition-colors duration-300 hover:border-foreground/45 scroll-mt-24"
    >
      <div className="border-b border-border p-2.5">
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[var(--radius-image)] bg-card">
          <Media
            src={service.imageSrc}
            alt={service.imageAlt}
            loading="lazy"
            decoding="async"
            className="size-full object-cover transition-transform duration-700 ease-[var(--ease-out)] hover:scale-[1.03]"
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-5 p-[clamp(1.5rem,2.5vw,2.25rem)]">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-border bg-card text-accent">
              <Icon className="size-4" aria-hidden="true" />
            </span>
            <span className="font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-muted-foreground tabular-nums">
              {service.number}
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-2.5">
          <h3 className="text-[length:clamp(1.65rem,1.25rem+1.2vw,2.35rem)] uppercase leading-[0.98] tracking-[var(--heading-tracking)] text-foreground">
            {service.title}
          </h3>
          <p className="text-[length:var(--text-body)] leading-[1.6] text-muted-foreground">
            {service.shortDescription}
          </p>
        </div>

        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              id={panelId}
              initial={reduce ? { opacity: 1 } : { height: 0, opacity: 0 }}
              animate={reduce ? { opacity: 1 } : { height: "auto", opacity: 1 }}
              exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.45, ease: EASE }}
              className="overflow-hidden"
            >
              <div className="flex flex-col gap-5 border-t border-border pt-5">
                <p className="text-[length:var(--text-small)] leading-[1.65] text-foreground/85">
                  {service.expandedIntro}
                </p>

                <div>
                  <p className="mb-3 font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                    {content.benefitsLabel}
                  </p>
                  <ul className="flex flex-col gap-2.5">
                    {service.benefits.map((benefit) => (
                      <li
                        key={benefit}
                        className="flex items-start gap-2.5 text-[length:var(--text-small)] leading-[1.5] text-foreground/90"
                      >
                        <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
                          <Check className="size-3" aria-hidden="true" />
                        </span>
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-l-2 border-accent/45 pl-4">
                  <p className="font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                    {content.whenLabel}
                  </p>
                  <p className="mt-1 text-[length:var(--text-small)] leading-[1.55] text-foreground/80">
                    {service.whenToConsider}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
          <button
            type="button"
            onClick={onToggle}
            aria-expanded={expanded}
            aria-controls={panelId}
            className="inline-flex cursor-pointer items-center gap-2 font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-foreground/80 transition-colors hover:text-accent"
          >
            <span>{expanded ? content.collapseLabel : content.expandLabel}</span>
            <ChevronDown
              className={`size-4 transition-transform duration-300 ${expanded ? "rotate-180" : ""}`}
              aria-hidden="true"
            />
          </button>

          <a
            href="#contact-plum-form"
            onClick={handleBookClick}
            className="btn-link"
          >
            <span>{service.ctaText}</span>
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}

export default function ServicesShowcase({
  content,
  onSelectService,
}: ServicesShowcaseProps) {
  const [activeFilter, setActiveFilter] = useState<ServiceCategoryKey>("all");
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const filteredItems =
    activeFilter === "all"
      ? content.items
      : content.items.filter((item) => item.category === activeFilter);

  const toggleItem = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="services-details"
      aria-label={content.title}
      className="relative bg-background py-[var(--section-space)] text-foreground scroll-mt-12"
    >
      <div className="mx-auto w-[var(--container)]">
        <div className="flex flex-col items-center gap-6 text-center">
          <Reveal as="p" variant="fade" className="font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-accent">
            {content.eyebrow}
          </Reveal>
          <EraTitle text={content.title} script={content.script} rule className="max-w-[14ch]" />
          <Reveal as="p" variant="up" delay={0.1} className="max-w-[44rem] text-[length:var(--text-body-lg)] leading-[1.6] text-muted-foreground">
            {content.intro}
          </Reveal>
        </div>

        <div
          role="tablist"
          aria-label={content.eyebrow}
          className="mt-[clamp(2.5rem,5vw,3.5rem)] flex flex-wrap items-center justify-center gap-3"
        >
          {content.filters.map((filter) => {
            const active = activeFilter === filter.key;
            return (
              <button
                key={filter.key}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveFilter(filter.key)}
                className={`min-h-[2.75rem] cursor-pointer rounded-full border px-5 py-2 font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[0.14em] transition-colors duration-300 ${
                  active
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-transparent text-foreground/80 hover:border-foreground hover:text-foreground"
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        <div className="mt-[clamp(2.5rem,5vw,4rem)] grid grid-cols-1 items-start gap-[var(--gap)] lg:grid-cols-2">
          {filteredItems.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              expanded={Boolean(expandedIds[service.id])}
              onToggle={() => toggleItem(service.id)}
              content={content}
              onSelectService={onSelectService}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
