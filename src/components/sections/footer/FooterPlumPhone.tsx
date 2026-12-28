import { Link, useLocation } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type FooterLink = { text: string; href: string };
type FooterColumn = { title: string; links: FooterLink[] };
type OpeningHour = { days: string; hours: string };

type FooterPlumPhoneProps = {
  phone?: string;
  phoneHref?: string;
  email?: string;
  address?: string[];
  hoursTitle?: string;
  openingHours?: OpeningHour[];
  appointmentUrl?: string;
  appointmentText?: string;
  columns?: FooterColumn[];
  legal?: string;
  brand?: string;
  logoSrc?: string;
  toTopText?: string;
  ariaLabel?: string;
  className?: string;
};

const EASE_OUT: [number, number, number, number] = [0.25, 1, 0.5, 1];

const FooterPlumPhone = ({
  phone = "514-933-6800",
  phoneHref,
  email = "info@cliniquedenticare.com",
  address = [],
  hoursTitle = "Opening Hours",
  openingHours = [],
  appointmentUrl,
  appointmentText,
  columns = [],
  legal = "Clinique Denticare. All rights reserved.",
  brand = "Clinique Denticare",
  logoSrc,
  toTopText = "To top",
  ariaLabel,
  className,
}: FooterPlumPhoneProps) => {
  const reduce = useReducedMotion();
  const location = useLocation();
  const isHome = location.pathname === "/";
  const toTop = () => window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  const resolvedPhoneHref = phoneHref ?? `tel:${phone.replace(/[^\d+]/g, "")}`;

  return (
    <footer
      aria-label={ariaLabel ?? `${brand} contact`}
      className={cn(
        "relative z-10 bg-deep pt-[var(--section-space)] pb-[clamp(1.5rem,3vw,2.5rem)] text-deep-foreground",
        className,
      )}
    >
      <div className="mx-auto flex w-[var(--container)] flex-col items-center text-center">
        {logoSrc ? (
          <div className="inline-flex items-center justify-center rounded-full bg-white/95 px-7 py-2.5 shadow-sm">
            <img
              src={logoSrc}
              alt={brand}
              loading="lazy"
              decoding="async"
              className="h-[3.25rem] w-auto object-contain"
            />
          </div>
        ) : (
          <>
            <svg aria-hidden="true" viewBox="0 0 40 40" className="h-10 w-10 text-current">
              <path
                d="M20 4 V36 M4 20 H36 M8.7 8.7 L31.3 31.3 M31.3 8.7 L8.7 31.3"
                stroke="currentColor"
                strokeWidth={1}
                strokeLinecap="round"
                fill="none"
              />
              <circle cx="20" cy="20" r="3" stroke="currentColor" strokeWidth={1} fill="none" />
            </svg>
            <p className="mt-6 text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] opacity-70">
              {brand}
            </p>
          </>
        )}
        <motion.div
          initial={reduce ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="mt-[clamp(2rem,5vw,4rem)] overflow-hidden pb-[0.06em]"
        >
          <motion.a
            href={resolvedPhoneHref}
            variants={{
              hidden: { y: "105%" },
              show: { y: "0%", transition: { duration: 1.2, ease: EASE_OUT } },
            }}
            className="block text-balance text-[length:min(var(--text-display),11vw)] uppercase leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]"
          >
            {phone}
          </motion.a>
        </motion.div>
        {email && (
          <a
            href={`mailto:${email}`}
            className="btn-link mt-[clamp(1.5rem,3vw,2.5rem)] [overflow-wrap:anywhere]"
          >
            {email}
          </a>
        )}
        {address.length > 0 && (
          <div className="mt-6 flex flex-col gap-1">
            {address.map((line) => (
              <p key={line} className="text-[length:var(--text-small)] leading-[1.5] opacity-80">
                {line}
              </p>
            ))}
          </div>
        )}
        {appointmentUrl && appointmentText && (
          <a
            href={appointmentUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex min-h-[2.75rem] items-center justify-center rounded-full border border-deep-foreground/50 px-7 py-2.5 font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[0.14em] text-deep-foreground transition-colors duration-300 hover:bg-deep-foreground hover:text-deep"
          >
            {appointmentText}
          </a>
        )}
      </div>

      <div className="mx-auto mt-[var(--section-space)] w-[var(--container)] border-t border-deep-foreground/20 pt-[clamp(1.5rem,3vw,2.5rem)]">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div className="grid grid-cols-2 gap-x-[var(--gap)] gap-y-8 lg:flex lg:gap-[clamp(2rem,4vw,4rem)]">
            {columns.map((column) => (
              <nav
                key={column.title}
                aria-label={column.title}
                className="flex min-w-0 flex-col gap-3"
              >
                <p className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] opacity-60">
                  {column.title}
                </p>
                {column.links.map((link) => {
                  const external = /^https?:\/\//i.test(link.href);
                  const isRoute = !external && (link.href.startsWith("/") || (link.href.startsWith("#") && !isHome));
                  const targetHref = link.href.startsWith("#") && !isHome ? `/${link.href}` : link.href;
                  if (isRoute) {
                    return (
                      <Link
                        key={`${column.title}-${link.text}`}
                        to={targetHref}
                        className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] transition-opacity hover:opacity-75 [overflow-wrap:anywhere]"
                      >
                        {link.text}
                      </Link>
                    );
                  }
                  return (
                    <a
                      key={`${column.title}-${link.text}`}
                      href={link.href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noopener noreferrer" : undefined}
                      className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] transition-opacity hover:opacity-75 [overflow-wrap:anywhere]"
                    >
                      {link.text}
                    </a>
                  );
                })}
              </nav>
            ))}
            {openingHours.length > 0 && (
              <div className="col-span-2 flex min-w-0 flex-col gap-3 lg:col-span-1">
                <p className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] opacity-60">
                  {hoursTitle}
                </p>
                <dl className="flex flex-col gap-1.5">
                  {openingHours.map((row) => (
                    <div
                      key={row.days}
                      className="flex flex-wrap gap-x-3 text-[length:var(--text-label)] tracking-[0.08em] opacity-85"
                    >
                      <dt>{row.days}:</dt>
                      <dd className="tabular-nums">{row.hours}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
          </div>
          <div className="flex flex-col items-start gap-4 lg:items-end">
            <button type="button" onClick={toTop} className="btn-link cursor-pointer">
              {toTopText}
            </button>
            {legal && (
              <p className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] opacity-60">
                {legal}
              </p>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterPlumPhone;
