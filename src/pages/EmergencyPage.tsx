import { useEffect } from "react";
import EmergencyDentalSection from "@/components/sections/emergency/EmergencyDentalSection";
import { CLINIC_INFO, SITE_CONTENT } from "@/data/clinicContent";
import { useLanguage } from "@/utils/languageContext";

export default function EmergencyPage() {
  const { lang } = useLanguage();
  const content = SITE_CONTENT[lang];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  return (
    <div id="emergency-dental-service" data-section="emergency-dental-service">
      <EmergencyDentalSection
        content={content.emergencyPage}
        clinicInfo={CLINIC_INFO}
        lang={lang}
      />
    </div>
  );
}
