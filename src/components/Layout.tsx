import { Outlet } from "react-router-dom";
import NavbarSealCorner from "@/components/navbars/NavbarSealCorner";
import FooterPlumPhone from "@/components/sections/footer/FooterPlumPhone";
import { CLINIC_INFO, SITE_CONTENT } from "@/data/clinicContent";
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
          navItems={content.nav.items}
          menuText={content.nav.menuText}
          closeText={content.nav.closeText}
          lang={lang}
          onToggleLang={toggleLang}
          delay={0}
          cta={{
            text: content.nav.cta,
            href: CLINIC_INFO.appointmentUrl,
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
          phoneHref={CLINIC_INFO.phoneHref}
          email={CLINIC_INFO.email}
          address={CLINIC_INFO.address[lang]}
          hoursTitle={content.footer.hoursTitle}
          openingHours={CLINIC_INFO.openingHours[lang]}
          appointmentUrl={CLINIC_INFO.appointmentUrl}
          appointmentText={content.footer.appointmentText}
          columns={content.footer.columns}
          legal={content.footer.legal}
          toTopText={content.footer.toTopText}
        />
      </footer>
    </div>
  );
}
