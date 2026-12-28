import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { MotionMedia } from "@/components/kit/Media";

type HeroArchPosterProps = {
  title?: string;
  subtitle?: string;
  script?: string;
  labelLeft?: string;
  labelRight?: string;
  marquee?: string[];
  imageSrc?: string;
  imageAlt?: string;
  cta?: { text: string; href: string };
  secondaryCta?: { text: string; href: string };
  scrollHint?: string;
  intro?: boolean;
  introDelay?: number;
};

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

const DESKTOP_MASK =
  "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.04) 10%, rgba(0,0,0,0.13) 19%, rgba(0,0,0,0.30) 28%, rgba(0,0,0,0.56) 38%, rgba(0,0,0,0.81) 48%, rgba(0,0,0,0.95) 57%, rgba(0,0,0,1) 63%)";

const MOBILE_MASK =
  "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.1) 11%, rgba(0,0,0,0.38) 24%, rgba(0,0,0,0.74) 37%, rgba(0,0,0,0.94) 47%, rgba(0,0,0,1) 54%)";

const HeroArchPoster = ({
  title = "Un sourire en santé commence ici.",
  subtitle = "Des soins dentaires d'exception, une technologie de pointe et une approche personnelle au cœur de Montréal.",
  script = "Rivaune",
  labelLeft = "Rivaune — Clinique dentaire",
  labelRight = "Montréal",
  marquee = ["Soins doux", "Précision numérique", "Approche humaine"],
  imageSrc = "https://img.b2bpic.net/free-photo/empty-stomatology-orthodontist-hospital-cabinet-with-nobody-it_482257-10435.jpg",
  imageAlt = "Empty stomatology orthodontist hospital cabinet with nobody in it",
  cta = { text: "Prendre rendez-vous", href: "#contact-plum-form" },
  secondaryCta = { text: "Découvrir nos soins", href: "#services-details" },
  scrollHint = "Défiler",
  intro = true,
  introDelay = 0,
}: HeroArchPosterProps) => {
  const reduce = useReducedMotion() ?? false;
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["-3%", "3%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.08, 1.12]);
  const copyY = useTransform(scrollYProgress, [0, 1], ["0%", "-8%"]);

  const ticker = marquee.length ? marquee : [""];
  const baseDelay = intro && !reduce ? introDelay + 0.12 : 0;

  const words = title.trim().split(/\s+/).filter(Boolean);

  return (
    <section
      ref={sectionRef}
      aria-label="Hero"
      className="relative z-0 flex w-full flex-col overflow-hidden bg-background text-foreground lg:block lg:min-h-[max(100svh,46rem)]"
    >
      {/* Ambient white-to-ice-blue canvas supporting the editorial typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(155deg,#FFFFFF_0%,#F6F9FC_42%,var(--background)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_65%_at_18%_28%,rgb(255_255_255/0.9)_0%,rgb(255_255_255/0.35)_52%,transparent_80%)]"
      />

      {/* Desktop Right-Side Photograph: full height, seamlessly feathered into the left canvas via mask-image */}
      <motion.div
        initial={intro && !reduce ? { opacity: 0.88 } : false}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.15, ease: EASE_OUT, delay: introDelay }}
        style={{ maskImage: DESKTOP_MASK, WebkitMaskImage: DESKTOP_MASK }}
        className="pointer-events-none absolute inset-y-0 left-[40%] right-0 hidden overflow-hidden lg:block xl:left-[38%]"
      >
        <MotionMedia
          src={imageSrc}
          alt={imageAlt}
          loading="eager"
          fetchPriority="high"
          decoding="async"
          style={reduce ? undefined : { y: imageY, scale: imageScale }}
          className="absolute inset-0 size-full object-cover object-center"
        />
        {/* Subtle tonal edge glaze so the transition blends softly with ice blue without washing out the photo */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(90deg,rgb(234_241_247/0.2)_0%,transparent_42%)]"
        />
        {/* Whisper-soft top depth for balanced framing against fixed navigation */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-background/25 to-transparent"
        />
      </motion.div>

      {/* Main Editorial Content Container */}
      <div className="relative z-10 mx-auto flex w-[var(--container)] flex-col justify-between pb-6 pt-[clamp(6.5rem,11vh,8.25rem)] lg:min-h-[max(100svh,46rem)] lg:pb-[clamp(1.75rem,3.8vh,2.75rem)] lg:pl-[4.75rem] 2xl:pl-0">
        {/* Left Editorial Column (45-50% visual weight) */}
        <div className="flex flex-1 flex-col justify-center lg:w-[46%] lg:max-w-[34rem] xl:w-[45%] xl:max-w-[36rem]">
          <motion.div
            style={reduce ? undefined : { y: copyY }}
            className="flex flex-col items-start gap-[clamp(1.25rem,2.4vh,1.95rem)]"
          >
            {/* Eyebrow Metadata */}
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: EASE_OUT, delay: baseDelay }}
              className="flex flex-wrap items-center gap-x-3.5 gap-y-1 font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-accent"
            >
              <span className="inline-block h-px w-8 bg-accent/70" aria-hidden="true" />
              <span>{labelLeft}</span>
              {labelRight && (
                <>
                  <span className="text-foreground/30" aria-hidden="true">·</span>
                  <span className="text-foreground/72">{labelRight}</span>
                </>
              )}
            </motion.div>

            {/* Oversized Editorial Serif Headline in Deep Navy */}
            <div className="relative flex w-fit max-w-full flex-col">
              <h1
                aria-label={title}
                className="max-w-[11ch] normal-case font-[family-name:var(--font-heading)] text-[length:clamp(3.15rem,11.8vw,4.75rem)] font-normal leading-[0.98] tracking-[-0.025em] text-foreground [text-wrap:balance] lg:max-w-[10.5ch] lg:text-[length:clamp(3.25rem,5.4vw,6.15rem)] lg:leading-[0.96]"
              >
                {words.map((word, index) => (
                  <span
                    key={`${word}-${index}`}
                    className="-mt-[0.22em] mr-[0.2em] -mb-[0.06em] inline-block overflow-hidden pb-[0.12em] pt-[0.22em] align-top last:mr-0"
                  >
                    <motion.span
                      aria-hidden="true"
                      className="inline-block"
                      initial={reduce ? false : { y: "118%", opacity: 0 }}
                      animate={{ y: "0%", opacity: 1 }}
                      transition={{
                        duration: 0.85,
                        ease: EASE_OUT,
                        delay: baseDelay + 0.08 + index * 0.055,
                      }}
                    >
                      {word}
                    </motion.span>
                  </span>
                ))}
              </h1>

              {script && (
                <motion.p
                  aria-hidden="true"
                  initial={reduce ? false : { opacity: 0, x: -10 }}
                  animate={{ opacity: 0.88, x: 0 }}
                  transition={{ duration: 0.9, ease: EASE_OUT, delay: baseDelay + 0.42 }}
                  className="pointer-events-none mt-1.5 -rotate-2 font-[family-name:var(--font-script)] text-[clamp(2rem,6.5vw,2.75rem)] normal-case leading-[1.05] text-accent lg:mt-2 lg:self-end lg:pr-1 lg:text-right lg:text-[clamp(2.4rem,3.2vw,3.35rem)]"
                >
                  {script}
                </motion.p>
              )}
            </div>

            {/* Supporting Editorial Copy */}
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, ease: EASE_OUT, delay: baseDelay + 0.32 }}
              className="max-w-[30rem] font-sans text-[length:var(--text-body-lg)] font-normal leading-[1.62] text-foreground/82"
            >
              {subtitle}
            </motion.p>

            {/* Primary Teal CTA & Secondary Link */}
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, ease: EASE_OUT, delay: baseDelay + 0.44 }}
              className="flex w-full flex-wrap items-center gap-x-7 gap-y-4 pt-1 sm:w-auto"
            >
              {cta && (
                <a
                  href={cta.href}
                  className="group relative inline-flex min-h-[3.35rem] w-full items-center justify-center gap-3 overflow-hidden rounded-full bg-accent px-8 py-3.5 font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[0.16em] text-white shadow-[0_14px_34px_-12px_rgb(23_113_147/0.52)] transition-[transform,background-color,box-shadow] duration-300 ease-[var(--ease-out)] hover:-translate-y-0.5 hover:bg-deep hover:shadow-[0_18px_40px_-12px_rgb(2_44_66/0.52)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent active:translate-y-0 sm:w-auto"
                >
                  <span>{cta.text}</span>
                  <ArrowRight
                    className="size-4 transition-transform duration-300 ease-[var(--ease-out)] group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
              )}

              {secondaryCta && (
                <a
                  href={secondaryCta.href}
                  className="btn-link text-foreground transition-colors duration-300 hover:text-accent"
                >
                  <span>{secondaryCta.text}</span>
                </a>
              )}
            </motion.div>
          </motion.div>
        </div>

        {/* Desktop Bottom Editorial Rail */}
        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.85, ease: EASE_OUT, delay: baseDelay + 0.56 }}
          className="mt-8 hidden items-center justify-between gap-6 border-t border-foreground/12 pt-4 lg:flex"
        >
          {marquee.length > 0 && (
            <div className="min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(90deg,black_82%,transparent)] lg:max-w-[28rem]">
              <div className="flex w-max animate-[marquee-horizontal_30s_linear_infinite] motion-reduce:animate-none">
                {[0, 1].map((copy) => (
                  <div
                    key={copy}
                    aria-hidden={copy === 1 ? true : undefined}
                    className="flex shrink-0 items-center"
                  >
                    {[...ticker, ...ticker].map((word, i) => (
                      <p
                        key={`${copy}-${i}-${word}`}
                        className="shrink-0 pr-7 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-foreground/72"
                      >
                        {word}
                        <span className="ml-7 text-accent/60" aria-hidden="true">·</span>
                      </p>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          )}

          <a
            href="#services"
            aria-label={scrollHint}
            className="inline-flex shrink-0 items-center gap-2.5 rounded-full border border-foreground/12 bg-white/75 px-4 py-2 font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-foreground shadow-[0_6px_20px_-12px_rgb(11_37_69/0.2)] backdrop-blur-md transition-colors duration-300 hover:border-accent/45 hover:bg-white/95 hover:text-accent"
          >
            <span>{scrollHint}</span>
            <ArrowDown className="size-3.5" aria-hidden="true" />
          </a>
        </motion.div>
      </div>

      {/* Mobile & Tablet Photograph: sits cleanly below headline/CTA with continuous top gradient blend */}
      <motion.div
        initial={intro && !reduce ? { opacity: 0.9, y: 12 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.95, ease: EASE_OUT, delay: baseDelay + 0.18 }}
        className="pointer-events-none relative -mt-6 w-full lg:hidden"
      >
        <div
          style={{ maskImage: MOBILE_MASK, WebkitMaskImage: MOBILE_MASK }}
          className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-[16/10]"
        >
          <MotionMedia
            src={imageSrc}
            alt={imageAlt}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="size-full object-cover object-center"
          />
        </div>

        {/* Subtle Mobile Marquee Rail Anchoring Into Next Section */}
        {marquee.length > 0 && (
          <div className="border-t border-foreground/10 bg-background/95 py-3.5 backdrop-blur-sm">
            <div className="mx-auto w-[var(--container)] overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
              <div className="flex w-max animate-[marquee-horizontal_30s_linear_infinite] motion-reduce:animate-none">
                {[0, 1].map((copy) => (
                  <div
                    key={copy}
                    aria-hidden={copy === 1 ? true : undefined}
                    className="flex shrink-0 items-center"
                  >
                    {[...ticker, ...ticker].map((word, i) => (
                      <p
                        key={`${copy}-${i}-${word}`}
                        className="shrink-0 pr-6 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-foreground/72"
                      >
                        {word}
                        <span className="ml-6 text-accent/60" aria-hidden="true">·</span>
                      </p>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </motion.div>
    </section>
  );
};

export default HeroArchPoster;
