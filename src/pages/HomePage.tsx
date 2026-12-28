import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import HeroArchPoster from "@/components/sections/hero/HeroArchPoster";
import ServicesNightList from "@/components/sections/features/ServicesNightList";
import ServicesShowcase from "@/components/sections/features/ServicesShowcase";
import OurClinicSection from "@/components/sections/features/OurClinicSection";
import GalleryWindowMerge from "@/components/sections/gallery/GalleryWindowMerge";
import TechnologyShowcase from "@/components/sections/features/TechnologyShowcase";
import TeamFramedPortraits from "@/components/sections/team/TeamFramedPortraits";
import MetricsPlusCount from "@/components/sections/metrics/MetricsPlusCount";
import FirstVisitSteps from "@/components/sections/features/FirstVisitSteps";
import TestimonialPhotoQuote from "@/components/sections/testimonial/TestimonialPhotoQuote";
import ContactPlumForm from "@/components/sections/contact/ContactPlumForm";
import { CLINIC_INFO, SITE_CONTENT } from "@/data/clinicContent";
import { useLanguage } from "@/utils/languageContext";

export default function HomePage() {
  const { lang } = useLanguage();
  const location = useLocation();
  const content = SITE_CONTENT[lang];
  const featuredServices = content.servicesShowcase.items.filter(
    (service) => service.featuredInOverview,
  );

  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.slice(1);
    const frame = window.requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [location.hash]);

  return (
    <>
      <div id="hero" data-section="hero">
        <HeroArchPoster
          title={content.hero.title}
          script={content.hero.script}
          labelLeft={content.hero.labelLeft}
          labelRight={content.hero.labelRight}
          marquee={content.hero.marquee}
          cta={{
            text: content.hero.cta,
            href: CLINIC_INFO.appointmentUrl,
          }}
          imageSrc={content.hero.imageSrc}
          imageAlt={content.hero.imageAlt}
          intro={false}
        />
      </div>

      <div id="services" data-section="services">
        <ServicesNightList
          ariaLabel={content.servicesNight.ariaLabel}
          imageSrc={content.servicesNight.overviewImageSrc}
          imageAlt={content.servicesNight.overviewImageAlt}
          cta={{
            text: content.servicesNight.cta,
            href: CLINIC_INFO.appointmentUrl,
          }}
          exploreLink={{
            text: content.servicesNight.exploreLabel,
            href: "#services-details",
          }}
          items={featuredServices.map((service) => ({
            title: service.title,
            description: service.shortDescription,
            imageSrc: service.imageSrc,
            imageAlt: service.imageAlt,
          }))}
        />
      </div>

      <div id="services-showcase" data-section="services-showcase">
        <ServicesShowcase content={content.servicesShowcase} />
      </div>

      <div id="clinic-intro" data-section="clinic-intro">
        <OurClinicSection content={content.ourClinic} />
      </div>

      <div id="gallery" data-section="gallery">
        <GalleryWindowMerge
          word={content.gallery.word}
          quote={content.gallery.quote}
          credit={content.gallery.credit}
          imageSrc={content.gallery.imageSrc}
          imageAlt={content.gallery.imageAlt}
          items={content.gallery.items}
        />
      </div>

      <div id="technology" data-section="technology">
        <TechnologyShowcase content={content.technology} />
      </div>

      <div id="team-framed-portraits" data-section="team-framed-portraits">
        <TeamFramedPortraits
          eyebrow={content.team.eyebrow}
          title={content.team.title}
          script={content.team.script}
          dentistsLabel={content.team.dentistsLabel}
          hygienistsLabel={content.team.hygienistsLabel}
          dentists={content.team.dentists}
          hygienists={content.team.hygienists}
        />
      </div>

      <div id="metrics-plus-count" data-section="metrics-plus-count">
        <MetricsPlusCount
          title={content.metrics.title}
          items={content.metrics.items}
        />
      </div>

      <div id="your-first-visit" data-section="your-first-visit">
        <FirstVisitSteps content={content.firstVisit} />
      </div>

      <div id="testimonial" data-section="testimonial">
        <TestimonialPhotoQuote
          ariaLabel={content.mission.ariaLabel}
          imageSrc={content.mission.imageSrc}
          imageAlt={content.mission.imageAlt}
          items={content.mission.items}
        />
      </div>

      <div id="contact-plum-form" data-section="contact-plum-form">
        <ContactPlumForm
          title={content.contact.title}
          script={content.contact.script}
          submitText={content.contact.submitText}
          bookOnlineText={content.contact.bookOnlineText}
          appointmentUrl={CLINIC_INFO.appointmentUrl}
          hoursLabel={content.contact.hoursLabel}
          openingHours={CLINIC_INFO.openingHours[lang]}
          mapEmbedUrl={CLINIC_INFO.googleMapsEmbedUrl}
          mapLinkUrl={CLINIC_INFO.googleMapsLinkUrl}
          mapTitle={content.contact.mapTitle}
          mapAddressLabel={content.contact.mapAddressLabel}
          mapOpenLabel={content.contact.mapOpenLabel}
          options={content.contact.options}
          labels={content.contact.labels}
          details={content.contact.details}
        />
      </div>
    </>
  );
}
