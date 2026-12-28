import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import EraTitle from "@/components/kit/EraTitle";
import EraArchWindow from "@/components/kit/EraArchWindow";
import Media from "@/components/kit/Media";
import Reveal from "@/components/kit/Reveal";
import type { TeamMember } from "@/data/clinicContent";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type TeamFramedPortraitsProps = {
  eyebrow?: string;
  title?: string;
  script?: string;
  dentistsLabel: string;
  hygienistsLabel: string;
  dentists: TeamMember[];
  hygienists: TeamMember[];
  ariaLabel?: string;
  className?: string;
};

const EASE: [number, number, number, number] = [0.25, 1, 0.5, 1];

function TeamGroup({
  label,
  members,
  columnsClass,
  reduce,
}: {
  label: string;
  members: TeamMember[];
  columnsClass: string;
  reduce: boolean | null;
}) {
  return (
    <div className="flex flex-col items-center gap-[clamp(1.75rem,3vw,2.5rem)]">
      <div className="flex w-full max-w-[64rem] items-center gap-4">
        <span aria-hidden="true" className="h-px flex-1 bg-border" />
        <h3 className="font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-accent">
          {label}
        </h3>
        <span aria-hidden="true" className="h-px flex-1 bg-border" />
      </div>

      <ul className={cn("grid w-full gap-x-[var(--gap)] gap-y-[clamp(2rem,4vw,3rem)]", columnsClass)}>
        {members.map((member, i) => (
          <li key={member.name} className="flex min-w-0 flex-col gap-4">
            <div className="border border-border bg-background p-2">
              <EraArchWindow className="aspect-[4/5] w-full bg-card">
                {member.imageSrc ? (
                  <div className="absolute inset-0 bg-white">
                    <Media
                      src={member.imageSrc}
                      alt={member.imageAlt ?? member.name}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 h-full w-full origin-top scale-[1.08] object-cover object-top"
                    />
                  </div>
                ) : (
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(circle_at_50%_35%,var(--background),var(--card))]"
                  >
                    <span className="font-serif text-[length:clamp(3.25rem,2.4rem+3vw,5.25rem)] uppercase tracking-[0.04em] text-accent/80">
                      {member.initials}
                    </span>
                  </div>
                )}
              </EraArchWindow>
            </div>
            <motion.div
              initial={reduce ? false : "hidden"}
              whileInView="show"
              viewport={{ once: true, amount: 0.5 }}
              className="flex flex-col items-center gap-1.5 text-center"
            >
              <div className="overflow-hidden pb-[0.08em]">
                <motion.p
                  variants={{
                    hidden: { y: "105%" },
                    show: {
                      y: "0%",
                      transition: { duration: 1.0, ease: EASE, delay: (i % 3) * 0.08 },
                    },
                  }}
                  className="font-serif text-[length:clamp(1.375rem,1.1rem+0.9vw,1.9rem)] uppercase leading-[1.05] text-foreground [overflow-wrap:anywhere]"
                >
                  {member.name}
                </motion.p>
              </div>
            </motion.div>
          </li>
        ))}
      </ul>
    </div>
  );
}

const TeamFramedPortraits = ({
  eyebrow,
  title = "Dental Team",
  script = "Westmount",
  dentistsLabel,
  hygienistsLabel,
  dentists,
  hygienists,
  ariaLabel,
  className,
}: TeamFramedPortraitsProps) => {
  const reduce = useReducedMotion();

  return (
    <section
      aria-label={ariaLabel ?? title}
      className={cn("relative bg-background py-[var(--section-space)] text-foreground", className)}
    >
      <div className="mx-auto flex w-[var(--container)] flex-col items-center">
        {eyebrow && (
          <Reveal
            as="p"
            variant="fade"
            className="mb-4 font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-accent"
          >
            {eyebrow}
          </Reveal>
        )}
        <EraTitle text={title} script={script} rule />

        <div className="mt-[clamp(3rem,6vw,5rem)] flex w-full flex-col gap-[clamp(3.5rem,6vw,5rem)]">
          <TeamGroup
            label={dentistsLabel}
            members={dentists}
            columnsClass="mx-auto max-w-[64rem] grid-cols-1 sm:grid-cols-3"
            reduce={reduce}
          />
          <TeamGroup
            label={hygienistsLabel}
            members={hygienists}
            columnsClass="mx-auto max-w-[42rem] grid-cols-1 sm:grid-cols-2"
            reduce={reduce}
          />
        </div>
      </div>
    </section>
  );
};

export default TeamFramedPortraits;
