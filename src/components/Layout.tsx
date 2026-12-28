import { Outlet } from "react-router-dom";
import NavbarSealCorner from "@/components/navbars/NavbarSealCorner";
import FooterPlumPhone from "@/components/sections/footer/FooterPlumPhone";
import { CLINIC_INFO, SITE_CONTENT } from "@/data/rivauneContent";
import { useLanguage } from "@/utils/languageContext";

export default function Layout() {
  const { lang, toggleLang } = useLanguage();
  const content = SITE_CONTENT[lang];

  return (
    <div
      className="relative isolate min-h-svh flex flex-col bg-background text-foreground"
      data-button="outline"
      data-card="frame"
      data-pattern="none"
    >
      <header data-webild-section="Header">
        <NavbarSealCorner
          brand={content.nav.brand}
          subtitle={lang === "fr" ? "Clinique dentaire" : "Dental Clinic"}
          navItems={content.nav.items}
          menuText={content.nav.menuText}
          closeText={content.nav.closeText}
          delay={0}
          lang={lang}
          onToggleLang={toggleLang}
          cta={{
            text: content.nav.cta,
            href: "#contact-plum-form",
          }}
        />
      </header>
      <main
        className="flex-grow"
        data-button="outline"
        data-card="frame"
        data-pattern="none"
      >
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterPlumPhone
          brand={content.footer.brand}
          phone={CLINIC_INFO.phoneDisplay}
          email={CLINIC_INFO.email}
          address={CLINIC_INFO.address}
          columns={content.footer.columns}
          legal={content.footer.legal}
          toTopText={content.footer.toTopText}
        />
      </footer>
    </div>
  );
}
