import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { MotionMedia } from "@/components/kit/Media";
import FloatingGlassTooth from "@/components/kit/FloatingGlassTooth";

type HeroArchPosterProps = {
  title?: string;
  script?: string;
  labelLeft?: string;
  labelRight?: string;
  eyebrow?: string;
  subtitle?: string;
  marquee?: string[];
  imageSrc?: string;
  imageAlt?: string;
  cta?: { text: string; href: string };
  secondaryCta?: { text: string; href: string };
  scrollLabel?: string;
  intro?: boolean;
  introDelay?: number;
};

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

const HeroArchPoster = ({
  title = "Rivaune Dentaire",
  script = "Montréal",
  labelLeft = "Sourires sains",
  labelRight = "Approche humaine",
  eyebrow,
  subtitle,
  imageSrc = "",
  imageAlt = "",
  cta = { text: "Prendre RDV", href: "#contact-plum-form" },
  secondaryCta = { text: "Découvrir la clinique", href: "#our-clinic" },
  scrollLabel = "Défiler",
  intro = true,
  introDelay = 0,
}: HeroArchPosterProps) => {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollY } = useScroll();
  const viewportH = typeof window === "undefined" ? 900 : window.innerHeight || 900;
  const scrollProgress = useTransform(scrollY, (v) => Math.min(1, Math.max(0, v / viewportH)));

  const photoY = useTransform(scrollProgress, [0, 1], ["0%", "8%"]);
  const photoScale = useTransform(scrollProgress, [0, 1], [1.02, 1.09]);
  const contentY = useTransform(scrollProgress, [0, 1], ["0%", "-10%"]);
  const contentOpacity = useTransform(scrollProgress, [0, 0.65], [1, 0.15]);

  const titleLines = title.split(/\s+/).filter(Boolean);
  const resolvedEyebrow =
    eyebrow ?? [labelLeft, labelRight].filter(Boolean).join(" · ");
  const resolvedSubtitle =
    subtitle ??
    (labelLeft && labelRight ? `${labelLeft}. ${labelRight}.` : labelLeft || labelRight);

  const reveal = (delayOffset: number, yOffset = 18) => {
    if (!intro || reduce) {
      return { initial: false as const, animate: { opacity: 1, y: 0 } };
    }
    return {
      initial: { opacity: 0, y: yOffset },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.78, ease: EASE_OUT, delay: introDelay + delayOffset },
    };
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Hero"
      className="sticky top-0 z-[-1] min-h-svh w-full overflow-hidden bg-background text-foreground"
    >
      {/* Full-bleed clinic photograph with subtle scroll parallax */}
      <motion.div
        style={reduce ? undefined : { y: photoY, scale: photoScale }}
        className="absolute inset-0 will-change-transform"
      >
        <MotionMedia
          src={imageSrc}
          alt={imageAlt}
          loading="eager"
          decoding="async"
          fetchPriority="high"
          className="h-full w-full object-cover object-[70%_center] sm:object-[64%_center] lg:object-[62%_center]"
        />
      </motion.div>

      {/* Bright, seamless multi-stop ice-blue/white atmospheric mist blending text area into photo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(95deg, rgba(234,242,249,0.97) 0%, rgba(234,242,249,0.94) 24%, rgba(231,241,249,0.78) 40%, rgba(226,238,248,0.34) 58%, rgba(226,238,248,0.08) 76%, rgba(226,238,248,0.02) 100%)",
        }}
      />

      {/* Mobile vertical soft veil so stacked text always remains crisp above the clinic photo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 lg:hidden"
        style={{
          background:
            "linear-gradient(180deg, rgba(234,242,249,0.92) 0%, rgba(234,242,249,0.76) 44%, rgba(230,240,248,0.36) 72%, rgba(226,238,248,0.52) 100%)",
        }}
      />

      {/* Soft top luminous band ensuring crisp navbar legibility over the entire width */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[11rem]"
        style={{
          background:
            "linear-gradient(180deg, rgba(232,241,249,0.88) 0%, rgba(232,241,249,0.44) 52%, rgba(232,241,249,0) 100%)",
        }}
      />

      {/* Soft bottom vignette brightening the scroll indicator */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[10rem]"
        style={{
          background:
            "linear-gradient(0deg, rgba(220,234,245,0.55) 0%, rgba(220,234,245,0.18) 55%, rgba(220,234,245,0) 100%)",
        }}
      />

      {/* Ethereal azure light bloom softening the mist-to-photo transition */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-[14%] left-[14%] h-[42rem] w-[42rem] rounded-full opacity-55 blur-3xl sm:h-[52rem] sm:w-[52rem]"
        style={{
          background:
            "radial-gradient(circle, rgba(164,218,247,0.58) 0%, rgba(212,236,249,0.22) 48%, transparent 74%)",
        }}
      />

      {/* Delicate sweeping architectural refraction arcs */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="heroArcSoft" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.82" />
            <stop offset="48%" stopColor="#bfe7fb" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="heroArcLower" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.72" />
            <stop offset="60%" stopColor="#a7def7" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M-60 95 C 210 60, 440 120, 625 255"
          fill="none"
          stroke="url(#heroArcSoft)"
          strokeWidth="2.2"
        />
        <path
          d="M-80 680 C 170 720, 390 785, 595 920"
          fill="none"
          stroke="url(#heroArcLower)"
          strokeWidth="2.6"
        />
        <path
          d="M845 -30 C 895 70, 945 135, 1020 190"
          fill="none"
          stroke="url(#heroArcSoft)"
          strokeWidth="2"
          opacity="0.7"
        />
      </svg>

      {/* Centerpiece floating translucent glass 3D tooth with orbiting light rings */}
      <motion.div
        aria-hidden="true"
        initial={reduce || !intro ? false : { opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.05, ease: EASE_OUT, delay: introDelay + 0.18 }}
        className="pointer-events-none absolute right-[-6%] top-[34%] z-10 h-[15rem] w-[15rem] -translate-y-1/2 opacity-50 sm:right-[2%] sm:top-[48%] sm:h-[23rem] sm:w-[23rem] sm:opacity-90 lg:left-[47%] lg:right-auto lg:top-[15%] lg:h-[28rem] lg:w-[28rem] lg:translate-y-0 lg:opacity-100 xl:left-[48.5%] xl:top-[13%] xl:h-[33rem] xl:w-[33rem]"
      >
        <FloatingGlassTooth scrollProgress={scrollProgress} className="h-full w-full" />
      </motion.div>

      {/* Main content container */}
      <motion.div
        style={reduce ? undefined : { y: contentY, opacity: contentOpacity }}
        className="relative z-20 mx-auto flex min-h-svh w-[var(--container)] flex-col justify-between pb-[clamp(1.75rem,4vh,2.75rem)] pt-[clamp(6.5rem,13vh,8.5rem)]"
      >
        <div className="my-auto flex max-w-[38rem] flex-col items-start py-6 lg:max-w-[40rem] lg:py-0">
          {/* Eyebrow with hairline flanking rules */}
          {resolvedEyebrow && (
            <motion.div
              {...reveal(0.05, 12)}
              className="mb-6 flex items-center gap-3.5 text-deep/90 sm:mb-7"
            >
              <span aria-hidden="true" className="h-px w-8 bg-deep/45 sm:w-12" />
              <p className="m-0 font-[family-name:var(--font-label)] text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-deep/90 sm:text-[0.75rem]">
                {resolvedEyebrow}
              </p>
              <span aria-hidden="true" className="h-px w-8 bg-deep/45 sm:w-12" />
            </motion.div>
          )}

          {/* Stacked monumental Title-Case serif headline */}
          <motion.h1
            {...reveal(0.14, 24)}
            className="m-0 font-[family-name:var(--font-heading)] text-[length:clamp(3.6rem,9.8vw,6.8rem)] font-normal normal-case leading-[0.89] tracking-[-0.025em] text-deep"
          >
            {titleLines.map((word, index) => (
              <span key={`${word}-${index}`} className="block">
                {word}
              </span>
            ))}
          </motion.h1>

          {/* Calligraphic teal script city accent */}
          {script && (
            <motion.p
              {...reveal(0.26, 18)}
              className="-mt-1 mb-5 ml-[clamp(0.75rem,3vw,2.6rem)] font-[family-name:var(--font-script)] text-[length:clamp(2.8rem,6.4vw,4.9rem)] font-normal leading-[1.02] tracking-[0] text-accent sm:-mt-2 sm:mb-6"
            >
              {script}
            </motion.p>
          )}

          {/* Crisp supporting line */}
          {resolvedSubtitle && (
            <motion.p
              {...reveal(0.36, 14)}
              className="m-0 mb-8 max-w-[30rem] font-[family-name:var(--font-body)] text-[length:clamp(1.0625rem,1.45vw,1.3rem)] font-normal leading-[1.45] tracking-[-0.01em] text-foreground/90 sm:mb-9"
            >
              {resolvedSubtitle}
            </motion.p>
          )}

          {/* Primary dark navy pill CTA + subtle circular clinic explore action */}
          <motion.div
            {...reveal(0.45, 14)}
            className="flex flex-wrap items-center gap-4 sm:gap-6"
          >
            {cta && (
              <a
                href={cta.href}
                className="group inline-flex min-h-[3.25rem] items-center gap-3.5 rounded-full bg-deep px-7 py-3 text-[0.9375rem] font-medium tracking-[0.01em] text-deep-foreground shadow-[0_14px_30px_rgba(2,44,66,0.22)] transition-all duration-300 hover:bg-accent hover:text-white hover:shadow-[0_16px_34px_rgba(23,113,147,0.3)] sm:px-8"
              >
                <span>{cta.text}</span>
                <ArrowRight
                  className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
            )}

            {secondaryCta && (
              <a
                href={secondaryCta.href}
                className="group inline-flex items-center gap-3 text-[0.9rem] font-medium tracking-[0.01em] text-deep transition-colors duration-300 hover:text-accent"
              >
                <span className="flex size-10 items-center justify-center rounded-full border border-deep/35 bg-white/45 text-deep backdrop-blur-sm transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-white">
                  <ArrowRight
                    className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
                <span>{secondaryCta.text}</span>
              </a>
            )}
          </motion.div>
        </div>

        {/* Bottom-center frosted Scroll Down indicator */}
        <motion.div
          {...reveal(0.56, 10)}
          className="flex justify-center pt-4"
        >
          <a
            href="#services"
            aria-label={scrollLabel}
            className="group flex flex-col items-center gap-2 text-deep/90 transition-colors duration-300 hover:text-accent"
          >
            <span className="flex size-11 items-center justify-center rounded-full border border-deep/30 bg-white/35 backdrop-blur-md transition-all duration-300 group-hover:border-accent group-hover:bg-white/65">
              <ChevronDown
                className="size-5 transition-transform duration-300 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </span>
            <span className="font-[family-name:var(--font-body)] text-[0.75rem] font-medium tracking-[0.08em]">
              {scrollLabel}
            </span>
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroArchPoster;
