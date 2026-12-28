import { ArrowLeft, ArrowUpRight, Check, Clock, Mail, MapPin, Phone, Printer, ShieldAlert } from "lucide-react";
import { Link } from "react-router-dom";
import EraArchWindow from "@/components/kit/EraArchWindow";
import Media from "@/components/kit/Media";
import Reveal from "@/components/kit/Reveal";
import type { ClinicInfo, SiteContent } from "@/data/clinicContent";

type EmergencyDentalSectionProps = {
  content: SiteContent["emergencyPage"];
  clinicInfo: ClinicInfo;
  lang: "fr" | "en";
};

function MetroBadge() {
  return (
    <span
      aria-hidden="true"
      className="inline-flex size-5 shrink-0 items-center justify-center rounded-[0.25rem] bg-[#0070B8] text-white"
    >
      <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="8" cy="8" r="6" />
        <path d="M8 4.5v6.25M5.5 8.5 8 11l2.5-2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

export default function EmergencyDentalSection({
  content,
  clinicInfo,
  lang,
}: EmergencyDentalSectionProps) {
  const addressLines = clinicInfo.address[lang];
  const openingHours = clinicInfo.openingHours[lang];

  return (
    <section
      aria-label={content.title}
      className="relative bg-background pb-[var(--section-space)] pt-[clamp(6.75rem,11vw,9.5rem)] text-foreground"
    >
      <div className="mx-auto w-[var(--container)]">
        <Reveal variant="fade" className="mb-[clamp(2rem,4vw,3.25rem)] flex flex-wrap items-center justify-between gap-4">
          <Link to="/" className="btn-link text-foreground/80 hover:text-foreground">
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            <span>{content.backHomeText}</span>
          </Link>
          <p className="inline-flex items-center gap-2 font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-accent">
            <ShieldAlert className="size-3.5" aria-hidden="true" />
            <span>{content.eyebrow}</span>
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-[clamp(2.5rem,4vw,4rem)] lg:grid-cols-[0.82fr_1.28fr_0.9fr] lg:items-start">
          {/* Left column: Emergency callout visual card */}
          <Reveal variant="up" className="flex flex-col border border-border bg-card/50 p-2.5 lg:sticky lg:top-28">
            <div className="relative">
              <EraArchWindow className="aspect-[3/4] w-full rounded-[var(--radius-image)] bg-deep">
                <Media
                  src={content.cardImageSrc}
                  alt={content.cardImageAlt}
                  loading="eager"
                  decoding="async"
                  className="absolute inset-0 size-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-deep via-deep/55 to-deep/15"
                />
                <div className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-4 p-[clamp(1.25rem,2.5vw,2rem)] text-center text-deep-foreground">
                  <span className="font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-accent-foreground">
                    {content.cardEyebrow}
                  </span>
                  <p className="max-w-[14ch] font-serif text-[length:clamp(1.75rem,1.4rem+1vw,2.25rem)] uppercase leading-[0.98] text-deep-foreground">
                    {content.cardTitle}
                  </p>
                  <a
                    href={clinicInfo.phoneHref}
                    className="inline-flex min-h-[2.75rem] w-full items-center justify-center gap-2 rounded-full bg-deep-foreground px-5 py-2.5 font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[0.12em] text-deep transition-opacity duration-300 hover:opacity-90"
                  >
                    <Phone className="size-3.5 shrink-0" aria-hidden="true" />
                    <span className="tabular-nums">
                      {content.cardCallPrefix} {clinicInfo.phoneDisplay}
                    </span>
                  </a>
                </div>
              </EraArchWindow>
            </div>
          </Reveal>

          {/* Center column: Emergency heading, intro & 9 conditions */}
          <div className="flex flex-col items-start gap-[clamp(1.75rem,3vw,2.5rem)]">
            <div className="flex flex-col items-start gap-4">
              <div className="flex items-start gap-4">
                <span className="mt-1 flex size-12 shrink-0 items-center justify-center rounded-full border border-border bg-card text-accent">
                  <Phone className="size-5" aria-hidden="true" />
                </span>
                <div className="flex flex-col">
                  <h1 className="text-[length:clamp(2.4rem,1.4rem+3.4vw,4.25rem)] uppercase leading-[0.92] tracking-[var(--heading-tracking)] text-foreground">
                    {content.title}
                  </h1>
                  <p
                    aria-hidden="true"
                    className="mt-1 -rotate-2 self-start font-[family-name:var(--font-script)] text-[length:clamp(1.9rem,1.3rem+1.6vw,2.75rem)] leading-none normal-case text-accent"
                  >
                    {content.script}
                  </p>
                </div>
              </div>

              <Reveal
                as="p"
                variant="up"
                delay={0.08}
                className="max-w-[40rem] text-[length:var(--text-body-lg)] leading-[1.6] text-foreground/85"
              >
                {content.introBeforePhone}
                <a
                  href={clinicInfo.phoneHref}
                  className="font-semibold tabular-nums text-foreground underline decoration-accent/60 underline-offset-4 transition-colors hover:text-accent"
                >
                  {clinicInfo.phoneDisplay}
                </a>
                {content.introAfterPhone}
              </Reveal>
            </div>

            <Reveal variant="up" delay={0.14} className="w-full border-t border-border pt-6">
              <ul className="flex flex-col divide-y divide-border">
                {content.conditions.map((condition) => (
                  <li
                    key={condition}
                    className="flex items-center gap-3.5 py-3.5 text-[length:var(--text-body)] leading-[1.45] text-foreground"
                  >
                    <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
                      <Check className="size-3" aria-hidden="true" />
                    </span>
                    <span>{condition}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal variant="up" delay={0.2} className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={clinicInfo.phoneHref}
                className="btn-primary"
              >
                <span className="btn-label inline-flex items-center gap-2.5">
                  <Phone className="size-3.5" aria-hidden="true" />
                  <span className="tabular-nums">
                    {content.callCtaText} · {clinicInfo.phoneDisplay}
                  </span>
                </span>
              </a>
              <a
                href={clinicInfo.appointmentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <span className="btn-label inline-flex items-center gap-2">
                  <span>{content.bookCtaText}</span>
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </span>
              </a>
            </Reveal>
          </div>

          {/* Right column: Office, Contact & Open hours */}
          <Reveal
            variant="up"
            delay={0.16}
            className="flex flex-col divide-y divide-border border border-border bg-card/50 p-[clamp(1.5rem,2.5vw,2.25rem)]"
          >
            {/* Office */}
            <div className="flex flex-col gap-3 pb-7">
              <div className="flex items-center gap-2.5 font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-accent">
                <MapPin className="size-4" aria-hidden="true" />
                <h2 className="font-mono font-semibold tracking-[var(--label-tracking)] leading-normal">{content.officeTitle}</h2>
              </div>
              <address className="flex flex-col gap-1 not-italic text-[length:var(--text-body)] leading-[1.55] text-foreground/90">
                {addressLines.map((line, i) => (
                  <p key={line} className={i === addressLines.length - 1 ? "text-muted-foreground" : undefined}>
                    {i === addressLines.length - 1 ? `(${line})` : line}
                  </p>
                ))}
              </address>
              <a
                href={clinicInfo.googleMapsLinkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex w-fit items-center gap-2 text-[length:var(--text-small)] font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
              >
                <MetroBadge />
                <span>{clinicInfo.metro}</span>
              </a>
            </div>

            {/* Contact */}
            <div className="flex flex-col gap-3 py-7">
              <div className="flex items-center gap-2.5 font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-accent">
                <Mail className="size-4" aria-hidden="true" />
                <h2 className="font-mono font-semibold tracking-[var(--label-tracking)] leading-normal">{content.contactTitle}</h2>
              </div>
              <div className="flex flex-col gap-2 text-[length:var(--text-body)] leading-[1.5] text-foreground/90">
                <a
                  href={clinicInfo.emailHref}
                  className="w-fit underline decoration-border underline-offset-4 transition-colors hover:text-accent hover:decoration-accent [overflow-wrap:anywhere]"
                >
                  {clinicInfo.email}
                </a>
                <a
                  href={clinicInfo.phoneHref}
                  className="inline-flex w-fit items-center gap-2 tabular-nums transition-colors hover:text-accent"
                >
                  <Phone className="size-3.5 text-muted-foreground" aria-hidden="true" />
                  <span>
                    {content.telLabel}: {clinicInfo.phoneDisplay}
                  </span>
                </a>
                <p className="inline-flex w-fit items-center gap-2 tabular-nums text-muted-foreground">
                  <Printer className="size-3.5" aria-hidden="true" />
                  <span>
                    {content.faxLabel}: {clinicInfo.faxDisplay}
                  </span>
                </p>
              </div>
            </div>

            {/* Open hours */}
            <div className="flex flex-col gap-3 pt-7">
              <div className="flex items-center gap-2.5 font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-accent">
                <Clock className="size-4" aria-hidden="true" />
                <h2 className="font-mono font-semibold tracking-[var(--label-tracking)] leading-normal">{content.hoursTitle}</h2>
              </div>
              <dl className="flex flex-col gap-2">
                {openingHours.map((row) => (
                  <div
                    key={row.days}
                    className="flex flex-wrap items-baseline justify-between gap-2 text-[length:var(--text-small)] leading-[1.5]"
                  >
                    <dt className="font-medium text-foreground">{row.days}</dt>
                    <dd className="tabular-nums text-muted-foreground">{row.hours}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
