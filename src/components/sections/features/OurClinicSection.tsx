import { ArrowRight } from "lucide-react";
import EraArchWindow from "@/components/kit/EraArchWindow";
import EraTitle from "@/components/kit/EraTitle";
import Media from "@/components/kit/Media";
import Reveal from "@/components/kit/Reveal";
import type { SiteContent } from "@/data/rivauneContent";

type OurClinicSectionProps = {
  content: SiteContent["ourClinic"];
};

export default function OurClinicSection({ content }: OurClinicSectionProps) {
  return (
    <section
      id="our-clinic"
      aria-label={content.title}
      className="relative bg-secondary py-[var(--section-space)] text-secondary-foreground scroll-mt-12"
    >
      <div className="mx-auto grid w-[var(--container)] grid-cols-1 gap-[clamp(3rem,6vw,5.5rem)] lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
        <Reveal variant="up" className="flex flex-col gap-4">
          <div className="border border-secondary-foreground/20 p-2.5">
            <EraArchWindow className="aspect-[4/5] w-full rounded-[var(--radius-image)]">
              <Media
                src={content.imageSrc}
                alt={content.imageAlt}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 size-full object-cover object-center"
              />
            </EraArchWindow>
          </div>
          <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
            {content.imageCaption}
          </p>
        </Reveal>

        <div className="flex flex-col items-start gap-[clamp(1.75rem,3vw,2.5rem)]">
          <div className="flex flex-col items-start gap-4">
            <p className="font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-accent">
              {content.eyebrow}
            </p>
            <EraTitle
              text={content.title}
              script={content.script}
              align="left"
              className="text-[length:var(--text-h2)] lg:text-[length:clamp(2.5rem,1.4rem+3.2vw,4.25rem)]"
              scriptClassName="text-[length:clamp(2.25rem,1.5rem+2.2vw,3.5rem)]"
            />
          </div>

          <Reveal as="p" variant="up" delay={0.08} className="max-w-[38rem] text-[length:var(--text-body-lg)] leading-[1.55] text-foreground">
            {content.lead}
          </Reveal>

          <Reveal as="p" variant="up" delay={0.14} className="max-w-[38rem] text-[length:var(--text-body)] leading-[1.7] text-muted-foreground">
            {content.body}
          </Reveal>

          <dl className="grid w-full grid-cols-1 gap-6 border-t border-secondary-foreground/20 pt-8 sm:grid-cols-3">
            {content.highlights.map((item) => (
              <div key={item.label} className="flex flex-col gap-2">
                <dt className="font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-foreground">
                  {item.label}
                </dt>
                <dd className="text-[length:var(--text-small)] leading-[1.55] text-muted-foreground">
                  {item.text}
                </dd>
              </div>
            ))}
          </dl>

          <a href="#our-technology" className="btn-secondary">
            <span className="btn-label inline-flex items-center gap-2">
              {content.ctaText}
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
