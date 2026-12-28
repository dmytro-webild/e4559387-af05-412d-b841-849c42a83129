import { useState } from "react";
import HeroArchPoster from "@/components/sections/hero/HeroArchPoster";
import ServicesNightList from "@/components/sections/features/ServicesNightList";
import ServicesShowcase from "@/components/sections/features/ServicesShowcase";
import OurClinicSection from "@/components/sections/features/OurClinicSection";
import GalleryWindowMerge from "@/components/sections/gallery/GalleryWindowMerge";
import TechnologyShowcase from "@/components/sections/features/TechnologyShowcase";
import FirstVisitSteps from "@/components/sections/features/FirstVisitSteps";
import TeamFramedPortraits from "@/components/sections/team/TeamFramedPortraits";
import MetricsPlusCount from "@/components/sections/metrics/MetricsPlusCount";
import TestimonialPhotoQuote from "@/components/sections/testimonial/TestimonialPhotoQuote";
import ContactPlumForm from "@/components/sections/contact/ContactPlumForm";
import { CLINIC_INFO, SITE_CONTENT } from "@/data/rivauneContent";
import { useLanguage } from "@/utils/languageContext";

export default function HomePage() {
  const { lang } = useLanguage();
  const content = SITE_CONTENT[lang];
  const [selectedServiceTopic, setSelectedServiceTopic] = useState<string | undefined>(undefined);

  return (
    <>
      <div id="hero" data-section="hero">
        <HeroArchPoster
          title={content.hero.title}
          script={content.hero.script}
          labelLeft={content.hero.labelLeft}
          labelRight={content.hero.labelRight}
          eyebrow={
            lang === "fr"
              ? "Soins dentaires à Montréal"
              : "Dental Care in Montreal"
          }
          subtitle={`${content.hero.labelLeft}. ${content.hero.labelRight}.`}
          marquee={content.hero.marquee}
          imageSrc={content.hero.imageSrc}
          imageAlt={content.hero.imageAlt}
          cta={{
            text: content.hero.cta,
            href: "#contact-plum-form",
          }}
          secondaryCta={{
            text: lang === "fr" ? "Découvrir la clinique" : "Explore Our Clinic",
            href: "#our-clinic",
          }}
          scrollLabel={lang === "fr" ? "Défiler" : "Scroll Down"}
        />
      </div>

      <div id="services" data-section="services">
        <ServicesNightList
          ariaLabel={content.servicesNight.ariaLabel}
          imageSrc={content.servicesNight.overviewImageSrc}
          imageAlt={content.servicesNight.overviewImageAlt}
          cta={{
            text: content.servicesNight.cta,
            href: "#contact-plum-form",
          }}
          exploreLink={{
            text: content.servicesNight.exploreLabel,
            href: "#services-details",
          }}
          items={content.servicesShowcase.items.map((service) => ({
            title: service.title,
            description: service.shortDescription,
            imageSrc: service.imageSrc,
            imageAlt: service.imageAlt,
          }))}
        />
      </div>

      <div id="services-showcase" data-section="services-showcase">
        <ServicesShowcase
          content={content.servicesShowcase}
          onSelectService={setSelectedServiceTopic}
        />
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

      <div id="your-first-visit" data-section="your-first-visit">
        <FirstVisitSteps content={content.firstVisit} />
      </div>

      <div id="team-framed-portraits" data-section="team-framed-portraits">
        <TeamFramedPortraits
          title={content.team.title}
          script={content.team.script}
          items={content.team.items}
        />
      </div>

      <div id="metrics-plus-count" data-section="metrics-plus-count">
        <MetricsPlusCount
          title={content.metrics.title}
          items={content.metrics.items}
        />
      </div>

      <div id="testimonial" data-section="testimonial">
        <TestimonialPhotoQuote
          ariaLabel={content.testimonials.ariaLabel}
          imageSrc={content.testimonials.imageSrc}
          imageAlt={content.testimonials.imageAlt}
          items={content.testimonials.items}
        />
      </div>

      <div id="contact-plum-form" data-section="contact-plum-form">
        <ContactPlumForm
          title={content.contact.title}
          script={content.contact.script}
          submitText={content.contact.submitText}
          options={content.contact.options}
          selectedOption={selectedServiceTopic}
          labels={content.contact.labels}
          details={content.contact.details}
          emergencyCallout={{
            title: content.contact.emergencyCalloutTitle,
            body: content.contact.emergencyCalloutBody,
            phoneDisplay: CLINIC_INFO.phoneDisplay,
            phoneHref: CLINIC_INFO.phoneHref,
            buttonText: content.contact.emergencyCalloutButton,
          }}
          imageSrc={content.contact.imageSrc}
          imageAlt={content.contact.imageAlt}
        />
      </div>
    </>
  );
}
