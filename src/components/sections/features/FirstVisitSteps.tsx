import { ArrowRight, ClipboardCheck, MessageCircle, Search } from "lucide-react";
import DrawOnScroll from "@/components/animation/DrawOnScroll";
import EraTitle from "@/components/kit/EraTitle";
import Reveal from "@/components/kit/Reveal";
import { CLINIC_INFO, type FirstVisitStep, type SiteContent } from "@/data/clinicContent";

type FirstVisitStepsProps = {
  content: SiteContent["firstVisit"];
};

const STEP_ICON_MAP: Record<FirstVisitStep["icon"], typeof MessageCircle> = {
  message: MessageCircle,
  search: Search,
  check: ClipboardCheck,
};

export default function FirstVisitSteps({ content }: FirstVisitStepsProps) {
  return (
    <section
      id="first-visit"
      aria-label={content.title}
      className="relative bg-deep py-[var(--section-space)] text-deep-foreground scroll-mt-12"
    >
      <div className="mx-auto w-[var(--container)]">
        <div className="flex flex-col items-center gap-6 text-center">
          <Reveal
            as="p"
            variant="fade"
            className="font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-accent-foreground"
          >
            {content.eyebrow}
          </Reveal>
          <EraTitle
            text={content.title}
            script={content.script}
            rule
            className="max-w-[14ch] text-deep-foreground"
          />
          <Reveal
            as="p"
            variant="up"
            delay={0.1}
            className="max-w-[42rem] text-[length:var(--text-body-lg)] leading-[1.6] text-deep-foreground/80"
          >
            {content.intro}
          </Reveal>
        </div>

        <ol className="mt-[clamp(3.5rem,6vw,5rem)] grid grid-cols-1 gap-[var(--gap)] lg:grid-cols-3">
          {content.steps.map((step, index) => {
            const Icon = STEP_ICON_MAP[step.icon];
            return (
              <Reveal
                as="li"
                key={step.number}
                variant="up"
                delay={index * 0.1}
                className="flex flex-col gap-6 border border-deep-foreground/20 p-[clamp(1.75rem,3vw,2.5rem)]"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="font-serif text-[length:clamp(2.5rem,2rem+1.5vw,3.5rem)] leading-none text-accent-foreground tabular-nums">
                    {step.number}
                  </span>
                  <span className="flex size-11 items-center justify-center rounded-full border border-deep-foreground/25 text-deep-foreground">
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                </div>

                <div className="h-px w-full">
                  <DrawOnScroll
                    d="M0 0.5 H320"
                    viewBox="0 0 320 1"
                    strokeWidth={1}
                    className="h-px w-full text-deep-foreground/30"
                  />
                </div>

                <div className="flex flex-col gap-3">
                  <h3 className="text-[length:clamp(1.75rem,1.4rem+1vw,2.25rem)] uppercase leading-[1] tracking-[var(--heading-tracking)] text-deep-foreground">
                    {step.title}
                  </h3>
                  <p className="text-[length:var(--text-body-lg)] leading-[1.5] text-deep-foreground/90">
                    {step.description}
                  </p>
                  <p className="text-[length:var(--text-small)] leading-[1.6] text-deep-foreground/70">
                    {step.detail}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </ol>

        <div className="mt-[clamp(2.5rem,5vw,4rem)] flex flex-col items-center justify-between gap-6 border-t border-deep-foreground/20 pt-8 text-center lg:flex-row lg:text-left">
          <p className="max-w-[38rem] text-[length:var(--text-body)] leading-[1.55] text-deep-foreground/80">
            {content.closingNote}
          </p>
          <a
            href={CLINIC_INFO.appointmentUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[2.75rem] shrink-0 items-center justify-center gap-2.5 rounded-full bg-deep-foreground px-7 py-3 font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[0.14em] text-deep transition-opacity duration-300 hover:opacity-90"
          >
            <span>{content.ctaText}</span>
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
