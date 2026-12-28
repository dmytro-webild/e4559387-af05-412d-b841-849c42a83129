"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import useMenuDialog from "@/components/kit/useMenuDialog";

type NavItem = { name: string; href: string };

type NavbarSealCornerProps = {
  brand?: string;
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

const NavbarSealCorner = ({
  brand = "Villa Solenne",
  logoSrc,
  navItems = [],
  cta,
  menuText = "Menu",
  closeText = "Close",
  delay = 2.2,
  lang,
  onToggleLang,
}: NavbarSealCornerProps) => {
  const reduce = useReducedMotion();
  const location = useLocation();
  const isHome = location.pathname === "/";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(() =>
    typeof window !== "undefined" ? window.scrollY > 40 : false,
  );
  const [activeHref, setActiveHref] = useState("");
  const [skipIntroDelay] = useState(() =>
    typeof window !== "undefined" ? window.scrollY > 40 : false,
  );
  const panelRef = useRef<HTMLDivElement>(null);
  const ringId = useId();
  const { scrollYProgress } = useScroll();
  const percent = useTransform(scrollYProgress, (v) => String(Math.round(v * 100)).padStart(2, "0"));
  useMenuDialog(open, panelRef, () => setOpen(false));
  const ring = `${brand} · ${brand} · `;
  const effectiveDelay = reduce || skipIntroDelay || !delay ? 0 : delay;

  const resolveHref = (href: string) => {
    if (href.startsWith("#") && !isHome) return `/${href}`;
    return href;
  };

  useEffect(() => {
    const hashIds = navItems
      .map((item) => item.href)
      .filter((href) => href.startsWith("#") && href.length > 1);

    const updateFromScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);

      if (!isHome) {
        setActiveHref(location.pathname);
        return;
      }

      if (!hashIds.length) {
        setActiveHref("");
        return;
      }
      const probeY = y + 160;
      let current = "";
      for (const href of hashIds) {
        const el = document.getElementById(href.slice(1));
        if (!el) continue;
        const top = el.getBoundingClientRect().top + y;
        if (probeY >= top) current = href;
      }
      setActiveHref(current);
    };

    updateFromScroll();
    window.addEventListener("scroll", updateFromScroll, { passive: true });
    window.addEventListener("resize", updateFromScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateFromScroll);
      window.removeEventListener("resize", updateFromScroll);
    };
  }, [navItems, isHome, location.pathname]);

  const langLabel = lang === "fr" ? "English" : "Français";

  return (
    <>
      <motion.nav
        aria-label="Main"
        initial={effectiveDelay ? { opacity: 0, y: -12 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: EASE_OUT, delay: effectiveDelay }}
        className={`fixed inset-x-0 top-0 z-50 border-b text-deep-foreground backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-500 ease-[var(--ease-out)] ${
          scrolled
            ? "border-deep-foreground/15 bg-deep/95 shadow-[0_8px_30px_rgba(2,44,66,0.18)]"
            : "border-deep-foreground/15 bg-deep/70"
        }`}
      >
        <div className="flex h-[4.25rem] w-full items-center justify-between gap-3 px-4 sm:px-6 lg:h-[4.5rem] lg:gap-6 lg:px-8">
          <Link
            to="/"
            onClick={() => {
              if (isHome) window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
            }}
            aria-label={brand}
            className={
              logoSrc
                ? "inline-flex h-[2.55rem] shrink-0 items-center justify-center rounded-full bg-white/95 px-3.5 py-1 shadow-sm transition-opacity duration-300 hover:opacity-90 lg:h-[2.85rem] lg:px-4"
                : "relative flex size-[3.1rem] shrink-0 items-center justify-center transition-opacity duration-300 hover:opacity-80 lg:size-[3.25rem] xl:size-[3.5rem]"
            }
          >
            {logoSrc ? (
              <img
                src={logoSrc}
                alt={brand}
                loading="eager"
                decoding="async"
                className="h-full w-auto object-contain"
              />
            ) : (
              <>
                <svg viewBox="0 0 100 100" fill="none" className="absolute inset-0 size-full animate-[spin_30s_linear_infinite] motion-reduce:animate-none">
                  <defs>
                    <path id={ringId} d="M50 50 m-38 0 a38 38 0 1 1 76 0 a38 38 0 1 1 -76 0" />
                  </defs>
                  <text fill="currentColor" className="text-[length:var(--text-label)] uppercase tracking-[0.3em]">
                    <textPath href={`#${ringId}`} textLength="236">
                      {ring}
                    </textPath>
                  </text>
                </svg>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1} className="absolute left-1/2 top-1/2 size-[1rem] -translate-x-1/2 -translate-y-1/2">
                  {[0, 45, 90, 135].map((deg) => (
                    <path key={deg} d="M12 1 V23" transform={`rotate(${deg} 12 12)`} />
                  ))}
                  <circle cx="12" cy="12" r="3.2" />
                </svg>
              </>
            )}
          </Link>

          {navItems.length > 0 && (
            <ul className="hidden min-w-0 flex-1 items-center justify-center gap-3.5 lg:flex xl:gap-7">
              {navItems.map((item) => {
                const isActive = activeHref === item.href;
                const to = resolveHref(item.href);
                const isRoute = item.href.startsWith("/") || !isHome;
                const linkClass = `relative inline-flex items-center whitespace-nowrap py-1.5 font-mono text-[0.6875rem] font-medium uppercase tracking-[0.06em] transition-opacity duration-300 xl:text-[length:var(--text-label)] xl:tracking-[0.14em] ${
                  isActive ? "opacity-100" : "opacity-80 hover:opacity-100"
                }`;
                const underline = (
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-0 h-px origin-left bg-deep-foreground transition-transform duration-300 ease-[var(--ease-out)] ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                );
                return (
                  <li key={item.href} className="shrink-0">
                    {isRoute ? (
                      <Link
                        to={to}
                        aria-current={isActive ? "page" : undefined}
                        className={linkClass}
                      >
                        {item.name}
                        {underline}
                      </Link>
                    ) : (
                      <a
                        href={to}
                        aria-current={isActive ? "true" : undefined}
                        className={linkClass}
                      >
                        {item.name}
                        {underline}
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>
          )}

          <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-2.5 lg:ml-0">
            {cta && (
              <a
                href={cta.href}
                target={/^https?:\/\//i.test(cta.href) ? "_blank" : undefined}
                rel={/^https?:\/\//i.test(cta.href) ? "noopener noreferrer" : undefined}
                className="hidden h-[2.4rem] items-center whitespace-nowrap rounded-full border border-deep-foreground bg-deep-foreground px-3.5 font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.06em] text-deep transition-opacity duration-300 hover:opacity-90 sm:inline-flex xl:h-[2.6rem] xl:px-5 xl:text-[length:var(--text-label)] xl:tracking-[0.12em]"
              >
                {cta.text}
              </a>
            )}
            {navItems.length > 0 && (
              <button
                type="button"
                aria-expanded={open}
                aria-label={open ? closeText : menuText}
                onClick={() => setOpen((v) => !v)}
                className="flex size-[2.5rem] cursor-pointer flex-col items-center justify-center gap-[0.3rem] rounded-full border border-deep-foreground/45 transition-colors duration-300 hover:border-deep-foreground lg:hidden"
              >
                <div aria-hidden="true" className="h-px w-[1rem] bg-current" />
                <div aria-hidden="true" className="h-px w-[1rem] bg-current" />
              </button>
            )}
            {lang && onToggleLang && (
              <button
                type="button"
                onClick={onToggleLang}
                aria-label={lang === "fr" ? "Switch language to English" : "Passer en français"}
                className="flex h-[2.4rem] cursor-pointer items-center whitespace-nowrap rounded-full border border-deep-foreground/35 px-3.5 font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.1em] transition-colors duration-300 hover:border-deep-foreground hover:bg-deep-foreground/10 xl:h-[2.6rem] xl:px-4 xl:text-[length:var(--text-label)] xl:tracking-[0.12em]"
              >
                {langLabel}
              </button>
            )}
          </div>
        </div>
      </motion.nav>

      <motion.div
        aria-hidden="true"
        initial={effectiveDelay ? { opacity: 0 } : false}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: effectiveDelay }}
        className="pointer-events-none fixed left-[calc(var(--gutter)+1.75rem)] top-1/2 z-40 hidden -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-[0.75rem] text-white mix-blend-difference lg:flex"
      >
        <div className="relative h-[8rem] w-px bg-current/25">
          <motion.div style={{ scaleY: scrollYProgress }} className="absolute inset-0 origin-top bg-current" />
        </div>
        <motion.p className="text-[length:var(--text-label)] tabular-nums tracking-[0.1em]">{percent}</motion.p>
      </motion.div>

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
            transition={{ duration: 0.8, ease: [0.75, 0, 0.25, 1] }}
            className="fixed inset-0 z-[70] flex flex-col bg-deep px-[var(--gutter)] pb-[var(--gutter)] pt-[clamp(1rem,3vh,1.75rem)] text-deep-foreground"
          >
            <div className="flex justify-end">
              <button type="button" onClick={() => setOpen(false)} aria-label={closeText} className="flex size-[2.75rem] items-center justify-center rounded-full border border-current">
                <div aria-hidden="true" className="relative size-[1rem]">
                  <div className="absolute left-0 top-1/2 h-px w-full rotate-45 bg-current" />
                  <div className="absolute left-0 top-1/2 h-px w-full -rotate-45 bg-current" />
                </div>
              </button>
            </div>
            <ul className="mt-[clamp(2rem,8vh,4rem)] flex flex-col items-center gap-[0.5rem] text-center">
              {navItems.map((item, i) => {
                const to = resolveHref(item.href);
                const isRoute = item.href.startsWith("/") || !isHome;
                return (
                  <li key={`${i}-${item.href}`} className="overflow-hidden">
                    {isRoute ? (
                      <motion.div
                        initial={reduce ? false : { y: "100%" }}
                        animate={{ y: "0%" }}
                        transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.3 + i * 0.06 }}
                      >
                        <Link
                          to={to}
                          onClick={() => setOpen(false)}
                          className="block font-[family-name:var(--font-heading)] text-[length:var(--text-h1)] uppercase leading-[0.9] tracking-[-0.02em] [overflow-wrap:anywhere]"
                        >
                          {item.name}
                        </Link>
                      </motion.div>
                    ) : (
                      <motion.a
                        href={to}
                        onClick={() => setOpen(false)}
                        initial={reduce ? false : { y: "100%" }}
                        animate={{ y: "0%" }}
                        transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.3 + i * 0.06 }}
                        className="block font-[family-name:var(--font-heading)] text-[length:var(--text-h1)] uppercase leading-[0.9] tracking-[-0.02em] [overflow-wrap:anywhere]"
                      >
                        {item.name}
                      </motion.a>
                    )}
                  </li>
                );
              })}
            </ul>
            {cta && (
              <div className="mt-auto flex justify-center pt-[2rem]">
                <a
                  href={cta.href}
                  target={/^https?:\/\//i.test(cta.href) ? "_blank" : undefined}
                  rel={/^https?:\/\//i.test(cta.href) ? "noopener noreferrer" : undefined}
                  onClick={() => setOpen(false)}
                  className="btn-secondary w-full"
                >
                  <p className="btn-label">{cta.text}</p>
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
