import { Outlet } from "react-router-dom";
import NavbarSealCorner from "@/components/navbars/NavbarSealCorner";
import FooterPlumPhone from "@/components/sections/footer/FooterPlumPhone";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="outline" data-card="frame" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarSealCorner
          brand="Rivaune"
          cta={{
            text: "Prendre rendez-vous",
            href: "#contact-plum-form"
          }}
        />
      </header>
      <main className="flex-grow" data-button="outline" data-card="frame" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterPlumPhone
          brand="Rivaune — Clinique dentaire"
          phone="+00 000 000 000"
          email="info@rivaune.ca"
          address={[
            "1250, boul. René-Lévesque Ouest",
            "Montréal, QC H3B 4W8"
          ]}
          columns={[
            {
              title: "Navigation",
              links: [
                {
                  text: "Services",
                  href: "#services"
                },
                {
                  text: "Notre Équipe",
                  href: "#team-framed-portraits"
                },
                {
                  text: "Galerie",
                  href: "#gallery"
                }
              ]
            },
            {
              title: "Clinique",
              links: [
                {
                  text: "Technologie",
                  href: "#metrics-plus-count"
                },
                {
                  text: "Témoignages",
                  href: "#testimonial"
                },
                {
                  text: "Prendre rendez-vous",
                  href: "#contact-plum-form"
                }
              ]
            },
            {
              title: "Informations",
              links: [
                {
                  text: "Confidentialité",
                  href: "#"
                },
                {
                  text: "Conditions d'utilisation",
                  href: "#"
                }
              ]
            }
          ]}
          legal="© 2026 Rivaune — Clinique dentaire. Tous droits réservés."
          toTopText="Haut de page"
        />
      </footer>
    </div>
  );
}
