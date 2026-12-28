"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import useMenuDialog from "@/components/kit/useMenuDialog";

type NavItem = { name: string; href: string };

type NavbarSealCornerProps = {
  brand?: string;
  subtitle?: string;
  logoSrc?: string;
  navItems?: NavItem[];
  cta?: { text: string; href: string };
  menuText?: string;
  closeText?: string;
  delay?: number;
  lang?: "fr" | "en";
  onToggleLang?: () => void;
};

const EASE_OUT: [number, number, number, number] = [0.25, 1, 0.5, 1];

const ToothBrandMark = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 36 38"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M18 8.5C15.5 8.5 13.7 5.5 10.6 5.5C6.2 5.5 4 9.5 4 14.8C4 20.5 7 23.6 8.1 28.1C9.1 32.1 9.8 35.5 12.1 35.5C14.2 35.5 14.9 30.8 16 27.6C16.6 25.8 17.2 25 18 25C18.8 25 19.4 25.8 20 27.6C21.1 30.8 21.8 35.5 23.9 35.5C26.2 35.5 26.9 32.1 27.9 28.1C29 23.6 32 20.5 32 14.8C32 9.5 29.8 5.5 25.4 5.5C22.3 5.5 20.5 8.5 18 8.5Z"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M9.6 13.2C10.5 10.8 12.2 9.9 14 10.4"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      opacity="0.72"
    />
  </svg>
);

const NavbarSealCorner = ({
  brand = "Rivaune",
  subtitle = "Clinique dentaire",
  logoSrc,
  navItems = [],
  cta = { text: "Book Appointment", href: "#contact-plum-form" },
  menuText = "Menu",
  closeText = "Close",
  delay = 0,
  lang,
  onToggleLang,
}: NavbarSealCornerProps) => {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  useMenuDialog(open, panelRef, () => setOpen(false));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.nav
        aria-label="Main"
        initial={reduce || !delay ? false : { opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: EASE_OUT, delay }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-border/75 bg-background/88 shadow-[0_6px_28px_rgba(2,44,66,0.08)] backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-[4.5rem] w-[var(--container)] items-center justify-between gap-4 sm:h-[5.25rem]">
          <a
            href="#hero"
            aria-label={brand}
            className="flex shrink-0 items-center gap-2.5 text-deep transition-opacity duration-300 hover:opacity-80 sm:gap-3"
          >
            {logoSrc ? (
              <img
                src={logoSrc}
                alt={brand}
                loading="eager"
                decoding="async"
                className="h-9 w-auto max-w-[11rem] object-contain object-left"
              />
            ) : (
              <>
                <ToothBrandMark className="size-8 shrink-0 text-deep sm:size-9" />
                <div className="flex flex-col leading-none">
                  <span className="font-[family-name:var(--font-heading)] text-[1.75rem] leading-[0.88] tracking-[-0.02em] text-deep sm:text-[2rem]">
                    {brand}
                  </span>
                  {subtitle && (
                    <span className="mt-0.5 font-[family-name:var(--font-label)] text-[0.58rem] font-semibold uppercase tracking-[0.22em] text-foreground/80">
                      {subtitle}
                    </span>
                  )}
                </div>
              </>
            )}
          </a>

          {navItems.length > 0 && (
            <ul className="hidden items-center gap-5 min-[1200px]:flex xl:gap-7">
              {navItems.map((item, i) => (
                <li key={`${i}-${item.href}`}>
                  <a
                    href={item.href}
                    className="group relative whitespace-nowrap py-1.5 text-[0.875rem] font-medium tracking-[0.01em] text-foreground/90 transition-colors duration-200 hover:text-deep"
                  >
                    {item.name}
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-300 group-hover:scale-x-100"
                    />
                  </a>
                </li>
              ))}
            </ul>
          )}

          <div className="flex shrink-0 items-center gap-2.5 sm:gap-4">
            {cta && (
              <a
                href={cta.href}
                className="hidden h-[2.75rem] items-center gap-2.5 whitespace-nowrap rounded-full bg-deep px-5 text-[0.8125rem] font-medium tracking-[0.01em] text-deep-foreground shadow-[0_6px_18px_rgba(2,44,66,0.18)] transition-all duration-300 hover:bg-accent hover:text-white sm:inline-flex xl:px-6"
              >
                <span>{cta.text}</span>
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </a>
            )}

            {lang && onToggleLang && (
              <button
                type="button"
                onClick={onToggleLang}
                aria-label={lang === "fr" ? "Switch language to English" : "Passer en français"}
                className={`flex h-9 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 text-[0.75rem] font-semibold uppercase tracking-[0.14em] transition-colors duration-300 ${
                  scrolled
                    ? "border border-border/80 bg-white/60 text-deep hover:border-deep/40"
                    : "border border-deep/15 bg-white/45 text-deep backdrop-blur-sm hover:bg-white/75"
                }`}
              >
                <span className={lang === "fr" ? "opacity-100" : "opacity-45"}>FR</span>
                <span aria-hidden="true" className="opacity-35">|</span>
                <span className={lang === "en" ? "opacity-100" : "opacity-45"}>EN</span>
              </button>
            )}

            {navItems.length > 0 && (
              <button
                type="button"
                aria-expanded={open}
                aria-label={open ? closeText : menuText}
                onClick={() => setOpen((v) => !v)}
                className="flex size-[2.5rem] flex-col items-center justify-center gap-[0.3rem] rounded-full border border-deep/25 bg-white/60 text-deep backdrop-blur-sm transition-colors duration-300 hover:bg-white min-[1200px]:hidden"
              >
                <div aria-hidden="true" className="h-[1.5px] w-4 bg-current" />
                <div aria-hidden="true" className="h-[1.5px] w-4 bg-current" />
              </button>
            )}
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            key="panel"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={menuText}
            initial={reduce ? { opacity: 0 } : { clipPath: "inset(0% 0% 100% 0% round 0 0 50vw 50vw)" }}
            animate={reduce ? { opacity: 1 } : { clipPath: "inset(0% 0% 0% 0% round 0 0 0vw 0vw)" }}
            exit={reduce ? { opacity: 0 } : { clipPath: "inset(0% 0% 100% 0% round 0 0 50vw 50vw)" }}
            transition={{ duration: 0.75, ease: [0.75, 0, 0.25, 1] }}
            className="fixed inset-0 z-[70] flex flex-col bg-deep px-[var(--gutter)] pb-[var(--gutter)] pt-[clamp(1rem,3vh,1.75rem)] text-deep-foreground"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5 text-deep-foreground">
                <ToothBrandMark className="size-8" />
                <span className="font-[family-name:var(--font-heading)] text-[1.75rem] leading-none">
                  {brand}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={closeText}
                className="flex size-[2.75rem] items-center justify-center rounded-full border border-deep-foreground/40 text-deep-foreground transition-colors hover:border-deep-foreground"
              >
                <div aria-hidden="true" className="relative size-4">
                  <div className="absolute left-0 top-1/2 h-px w-full rotate-45 bg-current" />
                  <div className="absolute left-0 top-1/2 h-px w-full -rotate-45 bg-current" />
                </div>
              </button>
            </div>
            <ul className="mt-[clamp(2rem,8vh,4rem)] flex flex-col items-center gap-3 text-center">
              {navItems.map((item, i) => (
                <li key={`${i}-${item.href}`} className="overflow-hidden">
                  <motion.a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    initial={reduce ? false : { y: "100%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 0.75, ease: EASE_OUT, delay: 0.22 + i * 0.055 }}
                    className="block font-[family-name:var(--font-heading)] text-[length:clamp(2.4rem,8vw,4.5rem)] leading-[0.98] tracking-[-0.02em] [overflow-wrap:anywhere] transition-opacity hover:opacity-75"
                  >
                    {item.name}
                  </motion.a>
                </li>
              ))}
            </ul>
            {cta && (
              <div className="mt-auto flex justify-center pt-8">
                <a
                  href={cta.href}
                  onClick={() => setOpen(false)}
                  className="inline-flex h-12 w-full max-w-sm items-center justify-center gap-2.5 rounded-full bg-deep-foreground px-6 text-[0.8125rem] font-semibold uppercase tracking-[0.14em] text-deep transition-opacity hover:opacity-90"
                >
                  <span>{cta.text}</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </a>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default NavbarSealCorner;
