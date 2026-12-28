import { useRef } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { MotionMedia } from "@/components/kit/Media";
import FloatingModelScene from "@/components/kit/FloatingModelScene";
import TranslucentTooth from "@/components/models/TranslucentTooth";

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
const TOOTH_MODEL = <TranslucentTooth />;

const HeroArchPoster = ({
  title = "A Healthier Smile Starts Here.",
  subtitle = "Exceptional dental care, advanced technology and a personal approach in the heart of Montreal.",
  script = "Rivaune",
  labelLeft = "Rivaune — Clinique dentaire",
  labelRight = "Montreal",
  marquee = ["Gentle care", "Digital precision", "Personal approach"],
  imageSrc = "photo://bright minimalist luxury dental clinic reception white marble glass natural daylight ice blue",
  imageAlt = "Bright modern luxury dental clinic reception with white marble desk and natural daylight",
  cta = { text: "Book an Appointment", href: "#contact-plum-form" },
  secondaryCta = { text: "Explore Services", href: "#services-details" },
  scrollHint = "Scroll",
  intro = true,
  introDelay = 0,
}: HeroArchPosterProps) => {
  const reduce = useReducedMotion() ?? false;
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { margin: "120px 0px" });
  const toothSpin = useMotionValue(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.08]);
  const copyY = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);
  const toothY = useTransform(scrollYProgress, [0, 1], ["0%", "6%"]);
  const toothRotateProgress = useTransform(scrollYProgress, [0, 1], [0.06, 0.88]);

  const ticker = marquee.length ? marquee : [""];
  const baseDelay = intro && !reduce ? introDelay + 0.15 : 0;

  // Split headline gently so oversized serif lines breathe naturally
  const words = title.trim().split(/\s+/).filter(Boolean);

  return (
    <section
      ref={sectionRef}
      aria-label="Hero"
      className="relative z-0 min-h-[100svh] w-full overflow-hidden bg-background text-foreground lg:min-h-[44rem]"
    >
      {/* Background: luminous photorealistic clinic reception with bright ice-blue/white editorial veils */}
      <motion.div
        initial={intro && !reduce ? { opacity: 0.92, scale: 1.05 } : false}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.1, ease: EASE_OUT, delay: introDelay }}
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <MotionMedia
          src={imageSrc}
          alt={imageAlt}
          loading="eager"
          fetchPriority="high"
          decoding="async"
          style={reduce ? undefined : { y: imageY, scale: imageScale }}
          className="absolute inset-0 size-full object-cover object-center lg:object-[64%_center]"
        />

        {/* Soft daylight white-to-ice-blue veil keeping reception photo vivid while securing serif legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-white/88 via-background/72 to-background/88 lg:bg-[linear-gradient(104deg,rgb(255_255_255/0.94)_0%,rgb(234_241_247/0.88)_38%,rgb(234_241_247/0.52)_64%,rgb(217_226_235/0.24)_100%)]"
        />

        {/* Subtle luminous top wash behind minimal fixed navigation */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[11rem] bg-gradient-to-b from-white/75 via-white/30 to-transparent"
        />

        {/* Delicate radial ice-blue sheen near the 3D sculptural tooth */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_48%_56%_at_76%_50%,rgb(255_255_255/0.55)_0%,rgb(203_238_255/0.22)_46%,transparent_76%)]"
        />

        {/* Gentle bottom anchor gradient flowing seamlessly into the next section */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[34%] bg-gradient-to-t from-background/90 via-background/35 to-transparent"
        />
      </motion.div>

      {/* Subtle architectural hairline frame echoing the clinic's signature aesthetic */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[0.75rem] rounded-[var(--radius-card)] border border-foreground/10 lg:inset-[1.25rem]"
      />

      {/* Main Editorial Composition */}
      <div className="relative z-10 mx-auto flex min-h-[100svh] w-[var(--container)] flex-col justify-between pb-[clamp(1.5rem,3.5vh,2.5rem)] pt-[clamp(6.5rem,11vh,8.25rem)] lg:min-h-[44rem] lg:pl-[4.75rem] 2xl:pl-0">
        <div className="grid flex-1 grid-cols-1 items-center gap-[clamp(1.75rem,4vw,3rem)] lg:grid-cols-[minmax(0,1.22fr)_minmax(0,0.78fr)] lg:gap-[clamp(2rem,4vw,4rem)]">
          {/* Left: Oversized editorial serif typography, supporting copy & prominent CTA */}
          <motion.div
            style={reduce ? undefined : { y: copyY }}
            className="flex flex-col items-start gap-[clamp(1.25rem,2.4vh,2rem)] lg:pr-4"
          >
            {/* Refined eyebrow metadata line */}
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
                  <span className="text-foreground/75">{labelRight}</span>
                </>
              )}
            </motion.div>

            {/* Oversized elegant serif headline (normal-case overrides global uppercase h1) */}
            <div className="relative flex w-fit max-w-full flex-col">
              <h1
                aria-label={title}
                className="max-w-[11.5ch] normal-case font-[family-name:var(--font-heading)] text-[length:clamp(3.15rem,11.8vw,4.75rem)] font-normal leading-[1.0] tracking-[-0.025em] text-foreground [text-wrap:balance] lg:max-w-[11ch] lg:text-[length:clamp(4rem,6.4vw,6.85rem)] lg:leading-[0.98]"
              >
                {words.map((word, index) => (
                  <span
                    key={`${word}-${index}`}
                    className="-mt-[0.22em] mr-[0.22em] -mb-[0.06em] inline-block overflow-hidden pb-[0.12em] pt-[0.22em] align-top last:mr-0"
                  >
                    <motion.span
                      aria-hidden="true"
                      className="inline-block"
                      initial={reduce ? false : { y: "120%", opacity: 0 }}
                      animate={{ y: "0%", opacity: 1 }}
                      transition={{
                        duration: 0.85,
                        ease: EASE_OUT,
                        delay: baseDelay + 0.08 + index * 0.06,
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
                  animate={{ opacity: 0.85, x: 0 }}
                  transition={{ duration: 0.9, ease: EASE_OUT, delay: baseDelay + 0.42 }}
                  className="pointer-events-none mt-2 -rotate-2 font-[family-name:var(--font-script)] text-[clamp(2rem,6.5vw,2.75rem)] normal-case leading-[1.05] text-accent lg:mt-2 lg:self-end lg:pr-2 lg:text-right lg:text-[clamp(2.5rem,3.6vw,3.6rem)]"
                >
                  {script}
                </motion.p>
              )}
            </div>

            {/* Supporting editorial copy */}
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, ease: EASE_OUT, delay: baseDelay + 0.34 }}
              className="max-w-[33rem] font-sans text-[length:var(--text-body-lg)] font-normal leading-[1.6] text-foreground/82"
            >
              {subtitle}
            </motion.p>

            {/* Prominent teal primary CTA + quiet editorial secondary link */}
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, ease: EASE_OUT, delay: baseDelay + 0.46 }}
              className="flex w-full flex-wrap items-center gap-x-7 gap-y-4 pt-1 sm:w-auto"
            >
              {cta && (
                <a
                  href={cta.href}
                  className="group inline-flex min-h-[3.25rem] w-full items-center justify-center gap-3 rounded-full bg-accent px-8 py-3.5 font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[0.16em] text-white shadow-[0_14px_34px_-12px_rgb(23_113_147/0.52)] transition-all duration-300 ease-[var(--ease-out)] hover:bg-deep hover:shadow-[0_16px_38px_-12px_rgb(2_44_66/0.5)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:w-auto"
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

          {/* Right: Subtle translucent 3D tooth integrated into an airy editorial arch */}
          <motion.div
            style={reduce ? undefined : { y: toothY }}
            initial={reduce ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.05, ease: EASE_OUT, delay: baseDelay + 0.2 }}
            className="relative mx-auto flex h-[15.5rem] w-full max-w-[16rem] items-center justify-center sm:h-[19rem] sm:max-w-[19rem] lg:h-[min(64svh,35rem)] lg:max-w-[26rem] lg:justify-self-end"
          >
            {/* Delicate hairline arch motif echoing Rivaune's editorial design language */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[6%] rounded-t-full border border-accent/22 bg-[linear-gradient(180deg,rgb(255_255_255/0.34)_0%,rgb(203_238_255/0.12)_55%,transparent_100%)] shadow-[inset_0_1px_0_rgb(255_255_255/0.7)] backdrop-blur-[2px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[12%] rounded-t-full border border-white/55"
            />

            {/* Soft luminous aura behind the frosted enamel tooth */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute size-[72%] rounded-full bg-[radial-gradient(circle,rgb(255_255_255/0.62)_0%,rgb(203_238_255/0.26)_48%,transparent_76%)] blur-2xl"
            />

            {/* Translucent 3D Tooth via FloatingModelScene (turns subtly with scroll) */}
            <div
              aria-hidden="true"
              className="pointer-events-none relative size-full"
            >
              <FloatingModelScene
                model={TOOTH_MODEL}
                progress={toothRotateProgress}
                spin={toothSpin}
                started={true}
                active={inView}
                reduce={reduce}
                scale={0.86}
                shadow={false}
                reflect={false}
                env="studio"
              />
            </div>
          </motion.div>
        </div>

        {/* Bottom editorial rail: subtle marquee & quiet scroll indicator */}
        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.85, ease: EASE_OUT, delay: baseDelay + 0.56 }}
          className="mt-6 flex items-center justify-between gap-6 border-t border-foreground/12 pt-4 lg:mt-8"
        >
          {marquee.length > 0 && (
            <div className="min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_88%,transparent)] lg:max-w-[30rem] lg:[mask-image:linear-gradient(90deg,black_82%,transparent)]">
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
                        className="shrink-0 pr-7 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-foreground/70"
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
            className="hidden shrink-0 items-center gap-2.5 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-foreground/72 transition-colors duration-300 hover:text-accent sm:inline-flex"
          >
            <span>{scrollHint}</span>
            <ArrowDown className="size-3.5" aria-hidden="true" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroArchPoster;
