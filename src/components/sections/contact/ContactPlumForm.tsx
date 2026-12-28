import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Clock, MapPin, Phone } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import EraTitle from "@/components/kit/EraTitle";
import { useKitMotion } from "@/components/kit/kitMotion";
import { useSiteForm } from "@/components/kit/submitForm";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Detail = { label: string; value: string; href?: string };

type OpeningHour = { days: string; hours: string };

type FormLabels = {
  name?: string;
  email?: string;
  enquiry?: string;
  message?: string;
  sending?: string;
  sent?: string;
  thanks?: string;
  error?: string;
};

type EmergencyCallout = {
  title: string;
  body: string;
  phoneDisplay: string;
  phoneHref: string;
  buttonText: string;
};

type ContactPlumFormProps = {
  title?: string;
  script?: string;
  options?: string[];
  labels?: FormLabels;
  submitText?: string;
  bookOnlineText?: string;
  appointmentUrl?: string;
  hoursLabel?: string;
  openingHours?: OpeningHour[];
  mapEmbedUrl?: string;
  mapLinkUrl?: string;
  mapTitle?: string;
  mapAddressLabel?: string;
  mapOpenLabel?: string;
  details?: Detail[];
  emergencyCallout?: EmergencyCallout;
  ariaLabel?: string;
  className?: string;
};

const ContactPlumForm = ({
  title = "Get in touch",
  script = "Denticare",
  options = [],
  labels,
  submitText = "Send",
  bookOnlineText,
  appointmentUrl,
  hoursLabel = "Opening Hours",
  openingHours = [],
  mapEmbedUrl,
  mapLinkUrl,
  mapTitle = "Clinique Denticare location map",
  mapAddressLabel = "1500 Atwater, Suite G41",
  mapOpenLabel = "Open in Google Maps",
  details = [],
  emergencyCallout,
  ariaLabel,
  className,
}: ContactPlumFormProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const formRef = useRef<HTMLFormElement>(null);
  const [topic, setTopic] = useState(options[0] ?? "");
  const form = useSiteForm(() => formRef.current?.reset());

  useEffect(() => {
    setTopic((current) => (options.includes(current) ? current : (options[0] ?? "")));
  }, [options]);

  const fade = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px -10% 0px" },
    transition: { duration: kit.base, ease: kit.ease, delay },
  });

  return (
    <section
      aria-label={ariaLabel ?? title}
      className={cn(
        "relative bg-secondary py-[var(--section-space)] text-secondary-foreground",
        className,
      )}
    >
      <div className="mx-auto grid w-[var(--container)] grid-cols-1 gap-[clamp(3rem,6vw,5.5rem)] lg:grid-cols-2 lg:items-start">
        <div className="flex flex-col gap-[clamp(2rem,4vw,3.25rem)]">
          <div className="flex flex-col items-start gap-6">
            <EraTitle text={title} script={script} align="left" className="max-w-[5em]" />
            {appointmentUrl && bookOnlineText && (
              <a
                href={appointmentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <span className="btn-label inline-flex items-center gap-2">
                  {bookOnlineText}
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </span>
              </a>
            )}
          </div>

          <motion.form
            ref={formRef}
            {...fade(0.2)}
            onSubmit={form.onSubmit}
            className="flex flex-col gap-7"
          >
            {form.honeypot}
            <div className="grid grid-cols-1 gap-7 xl:grid-cols-2">
              <label className="flex flex-col gap-2">
                <p className="text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-secondary-foreground/75">
                  {labels?.name ?? "Name"}
                </p>
                <input
                  name="name"
                  required
                  autoComplete="name"
                  className="border-0 border-b border-secondary-foreground/30 bg-transparent py-2 text-[length:var(--text-body)] text-secondary-foreground outline-none transition-colors duration-300 focus:border-secondary-foreground"
                />
              </label>
              <label className="flex flex-col gap-2">
                <p className="text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-secondary-foreground/75">
                  {labels?.email ?? "Email"}
                </p>
                <input
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  className="border-0 border-b border-secondary-foreground/30 bg-transparent py-2 text-[length:var(--text-body)] text-secondary-foreground outline-none transition-colors duration-300 focus:border-secondary-foreground"
                />
              </label>
            </div>
            {options.length > 0 && (
              <label className="flex flex-col gap-2">
                <p className="text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-secondary-foreground/75">
                  {labels?.enquiry ?? "Enquiry"}
                </p>
                <select
                  name="topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="border-0 border-b border-secondary-foreground/30 bg-transparent py-2 text-[length:var(--text-body)] text-secondary-foreground outline-none transition-colors duration-300 focus:border-secondary-foreground"
                >
                  {options.map((option) => (
                    <option
                      key={option}
                      value={option}
                      className="bg-secondary text-secondary-foreground"
                    >
                      {option}
                    </option>
                  ))}
                </select>
              </label>
            )}
            <label className="flex flex-col gap-2">
              <p className="text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-secondary-foreground/75">
                {labels?.message ?? "Message"}
              </p>
              <textarea
                name="message"
                rows={3}
                className="resize-none border-0 border-b border-secondary-foreground/30 bg-transparent py-2 text-[length:var(--text-body)] text-secondary-foreground outline-none transition-colors duration-300 focus:border-secondary-foreground"
              />
            </label>
            <div className="flex flex-wrap items-center gap-6">
              <button
                type="submit"
                disabled={form.sent || form.sending}
                className="btn-secondary disabled:cursor-default"
              >
                {form.sending
                  ? (labels?.sending ?? "Sending")
                  : form.sent
                    ? (labels?.sent ?? "Sent")
                    : form.failed
                      ? (labels?.error ?? "Not sent, please try again")
                      : submitText}
              </button>
              <p aria-live="polite" className="text-[length:var(--text-small)] text-secondary-foreground/75">
                {form.sent ? (labels?.thanks ?? "Thank you, we will reply within a day.") : ""}
              </p>
            </div>
          </motion.form>

          {emergencyCallout && (
            <motion.div
              {...fade(0.28)}
              className="flex flex-col gap-4 border border-deep/20 bg-deep p-6 text-deep-foreground"
            >
              <div className="flex items-center gap-2.5 font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-accent-foreground">
                <Phone className="size-4" aria-hidden="true" />
                <span>{emergencyCallout.title}</span>
              </div>
              <p className="text-[length:var(--text-small)] leading-[1.55] text-deep-foreground/85">
                {emergencyCallout.body}
              </p>
              <a
                href={emergencyCallout.phoneHref}
                className="inline-flex min-h-[2.75rem] w-fit items-center gap-2.5 rounded-full bg-deep-foreground px-6 py-2.5 font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[0.14em] text-deep transition-opacity duration-300 hover:opacity-90"
              >
                <Phone className="size-3.5" aria-hidden="true" />
                <span>
                  {emergencyCallout.buttonText} · {emergencyCallout.phoneDisplay}
                </span>
              </a>
            </motion.div>
          )}
        </div>

        <div className="flex flex-col gap-8">
          {mapEmbedUrl && (
            <div className="flex flex-col border border-secondary-foreground/25 bg-background p-2">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-card">
                <iframe
                  title={mapTitle}
                  src={mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="size-full border-0"
                  allowFullScreen
                />
              </div>
              {mapLinkUrl && (
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-3 py-3 text-foreground">
                  <span className="inline-flex items-center gap-2 font-mono text-[length:var(--text-label)] uppercase tracking-[0.12em] text-muted-foreground">
                    <MapPin className="size-3.5 text-accent" aria-hidden="true" />
                    {mapAddressLabel}
                  </span>
                  <a
                    href={mapLinkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-link text-foreground"
                  >
                    <span>{mapOpenLabel}</span>
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>
          )}

          {details.length > 0 && (
            <motion.dl {...fade(0.3)} className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {details.map((detail) => (
                <div key={detail.label} className="flex flex-col gap-1.5">
                  <dt className="text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-secondary-foreground/75">
                    {detail.label}
                  </dt>
                  <dd className="text-[length:var(--text-body)] leading-[1.5] [overflow-wrap:anywhere]">
                    {detail.href ? (
                      <a
                        href={detail.href}
                        className="underline decoration-secondary-foreground/40 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                      >
                        {detail.value}
                      </a>
                    ) : (
                      detail.value
                    )}
                  </dd>
                </div>
              ))}
            </motion.dl>
          )}

          {openingHours.length > 0 && (
            <motion.div
              {...fade(0.34)}
              className="flex flex-col gap-4 border-t border-secondary-foreground/20 pt-6"
            >
              <div className="flex items-center gap-2 font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-secondary-foreground/75">
                <Clock className="size-3.5 text-accent" aria-hidden="true" />
                <span>{hoursLabel}</span>
              </div>
              <dl className="flex flex-col gap-2">
                {openingHours.map((row) => (
                  <div
                    key={row.days}
                    className="flex flex-wrap items-baseline justify-between gap-2 text-[length:var(--text-body)]"
                  >
                    <dt className="font-medium text-secondary-foreground">{row.days}</dt>
                    <dd className="tabular-nums text-secondary-foreground/80">{row.hours}</dd>
                  </div>
                ))}
              </dl>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ContactPlumForm;
