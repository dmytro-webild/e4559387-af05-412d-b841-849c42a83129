import HeroArchPoster from "@/components/sections/hero/HeroArchPoster";
import ServicesNightList from "@/components/sections/features/ServicesNightList";
import GalleryWindowMerge from "@/components/sections/gallery/GalleryWindowMerge";
import TeamFramedPortraits from "@/components/sections/team/TeamFramedPortraits";
import MetricsPlusCount from "@/components/sections/metrics/MetricsPlusCount";
import TestimonialPhotoQuote from "@/components/sections/testimonial/TestimonialPhotoQuote";
import ContactPlumForm from "@/components/sections/contact/ContactPlumForm";

export default function HomePage() {
  return (
    <>
      <div id="hero" data-webild-section="HeroArchPoster" data-webild-section-id="HeroArchPoster-1" data-section="hero" className="contents" data-scene>
        <HeroArchPoster
          title="Rivaune Dentaire"
          script="Montréal"
          labelLeft="Sourires sains"
          labelRight="Approche humaine"
          marquee={[
            "Soins doux",
            "Technologie 3D",
            "Sérénité"
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/view-luxurious-hotel-interior-space_23-2150683411.jpg?_wi=1"
          imageAlt="modern dental clinic reception"
          cta={{
            text: "Prendre RDV",
            href: "#contact-plum-form"
          }}
        />
      </div>

      <div id="services" data-webild-section="ServicesNightList" data-webild-section-id="ServicesNightList-1" data-section="services" data-scene>
        <ServicesNightList
          items={[
            {
              title: "Soins généraux",
              description: "Examens complets et soins préventifs pour maintenir la santé de vos gencives et de vos dents.",
              imageSrc: "https://img.b2bpic.net/free-photo/young-african-american-man-guy-visiting-dentist-s-office-prevention-oral-cavity-man-famale-doctor-while-checkup-teeth_1157-42086.jpg",
              imageAlt: "dentist examining male patient"
            },
            {
              title: "Soin esthétique",
              description: "Blanchiment et facettes pour sublimer l'éclat de votre sourire naturel au quotidien.",
              imageSrc: "https://img.b2bpic.net/free-photo/stylish-young-girl-student-curly-dark-hair-looking-with-anticipation-interest-smiling-pleased-gazing-camera-waiting-hopeful-white-background_176420-46707.jpg",
              imageAlt: "smiling woman with hands under chin"
            },
            {
              title: "Implants dentaires",
              description: "Solutions durables pour remplacer les dents manquantes et retrouver votre confort.",
              imageSrc: "https://img.b2bpic.net/free-photo/man-dentist-s-appointment_1321-4592.jpg",
              imageAlt: "man sitting in a dentist chair"
            },
            {
              title: "Invisalign",
              description: "Aligneurs transparents et confortables pour aligner vos dents en toute discrétion.",
              imageSrc: "https://img.b2bpic.net/free-photo/dentist-taking-female-patients-tooth-x-ray_107420-73922.jpg",
              imageAlt: "female dentist with patient"
            },
            {
              title: "Orthodontie",
              description: "Corrections occlusales pour enfants et adultes avec des techniques modernes et douces.",
              imageSrc: "https://img.b2bpic.net/free-photo/dentist-standing-clinic_107420-65269.jpg",
              imageAlt: "male dentist in clinic"
            },
            {
              title: "Soin des canaux",
              description: "Soins endodontiques précis pour préserver efficacement vos dents naturelles.",
              imageSrc: "https://img.b2bpic.net/free-photo/professional-medical-stomatology-teeth-drill-prepared-dentistry-surgery-oral-dental-healt_482257-3470.jpg?_wi=1",
              imageAlt: "dental equipment on tray"
            },
            {
              title: "Soins des gencives",
              description: "Traitements avancés des gencives pour prévenir et soigner les inflammations.",
              imageSrc: "https://img.b2bpic.net/free-photo/woman-physician-consulting-female-office_1398-3762.jpg",
              imageAlt: "doctor consulting with a patient"
            },
            {
              title: "Urgence dentaire",
              description: "Prise en charge rapide pour soulager vos douleurs et traiter les urgences dentaires.",
              imageSrc: "https://img.b2bpic.net/free-photo/view-luxurious-hotel-interior-space_23-2150683411.jpg?_wi=2",
              imageAlt: "modern dental clinic reception"
            }
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/professional-medical-stomatology-teeth-drill-prepared-dentistry-surgery-oral-dental-healt_482257-3470.jpg?_wi=2"
          imageAlt="dental equipment on tray"
          cta={{
            text: "Prendre RDV",
            href: "#contact-plum-form"
          }}
        />
      </div>

      <div id="gallery" data-webild-section="GalleryWindowMerge" data-webild-section-id="GalleryWindowMerge-1" data-section="gallery" data-scene data-gallery>
        <GalleryWindowMerge
          word="RIVAUNE"
          quote="Un environnement serein conçu pour offrir des soins dentaires d'exception."
          credit="Dr Julien Garnier, Fondateur"
          imageSrc="https://img.b2bpic.net/free-photo/empty-startup-coworking-space-with-office-workspaces-computers-professional-business-space-company-department-spacious-agency-building-interior-modern-executive-environment_482257-67835.jpg"
          imageAlt="Empty startup coworking space with office workspaces and computers professional business space in company department Spacious agency building interior modern executive environment"
          items={[
            {
              title: "Réception épurée",
              imageSrc: "https://img.b2bpic.net/free-photo/hospital-reception-desk-with-computer-making-healthcare-appointments-patients-with-disease-registration-work-with-medical-checkup-reports-papers-forms-facility-lobby_482257-50665.jpg",
              imageAlt: "Hospital reception desk with computer, making healthcare appointments for patients with disease. Registration work with medical checkup reports and papers forms in facility lobby."
            },
            {
              title: "Technologie 3D",
              imageSrc: "https://img.b2bpic.net/free-photo/dental-tools-equipment-dental-chart-white-background_1232-4426.jpg",
              imageAlt: "Dental tools, equipment and dental chart on white background"
            },
            {
              title: "Salles de soin",
              imageSrc: "https://img.b2bpic.net/free-photo/young-female-dentist-treating-patients-teeth-with-dental-microscope-dentistry-concept_169016-66977.jpg",
              imageAlt: "Young female dentist treating patients teeth with dental microscope Dentistry concept"
            },
            {
              title: "Espace consultation",
              imageSrc: "https://img.b2bpic.net/free-photo/dentist-inviting-senior-man-consultation-dental-room-while-nurse-giving-patient-form-fill-indicating-sit-chair-waiting-area-slow-motion-shot-crowded-professional-orthodontist-office_482257-3575.jpg",
              imageAlt: "Dentist inviting senior man in consultation dental room while nurse giving to patient form to fill indicating to sit on chair in waiting area. Slow motion shot crowded professional orthodontist office"
            },
            {
              title: "Plateau technique",
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-medical-scalpel-blades-tray_23-2149299220.jpg",
              imageAlt: "Top view of medical scalpel blades in tray"
            },
            {
              title: "Ambiance apaisante",
              imageSrc: "https://img.b2bpic.net/free-photo/stylish-beautiful-spacious-dental-clinic_8353-9586.jpg",
              imageAlt: "Stylish beautiful spacious dental clinic"
            }
          ]}
        />
      </div>

      <div id="team-framed-portraits" data-webild-section="TeamFramedPortraits" data-webild-section-id="TeamFramedPortraits-1" data-section="team-framed-portraits">
        <TeamFramedPortraits
          title="Notre équipe d'experts"
          script="Notre équipe"
          items={[
            {
              name: "Dr. Julien Garnier",
              role: "Chirurgie implantaire",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-happy-male-dentist-looking-camera_23-2147862093.jpg",
              imageAlt: "Close-up of a happy male dentist looking at camera"
            },
            {
              name: "Dre. Manon Fournier",
              role: "Orthodontie esthétique",
              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-girl-sitting-dentist-s-office_1157-23501.jpg",
              imageAlt: "Beautiful girl sitting in the dentist's office"
            },
            {
              name: "Dr. Thomas Martin",
              role: "Dentisterie restauratrice",
              imageSrc: "https://img.b2bpic.net/free-photo/mid-adult-man-receiving-dental-treatment-from-female-dentist-clinic_662251-2555.jpg",
              imageAlt: "Mid adult man receiving dental treatment from female dentist in clinic"
            },
            {
              name: "Dre. Claire Moreau",
              role: "Endodontie et soins",
              imageSrc: "https://img.b2bpic.net/free-photo/woman-with-doctor-cosmetology-studio_1157-33844.jpg",
              imageAlt: "Woman with a doctor in cosmetology studio"
            },
            {
              name: "Dr. Maxime Bernard",
              role: "Parodontologie",
              imageSrc: "https://img.b2bpic.net/free-photo/doctor-interacting-with-patient-medical-office-hospital_1170-2093.jpg",
              imageAlt: "Doctor interacting with patient in medical office at hospital"
            },
            {
              name: "Dre. Léa Mercier",
              role: "Hygiène dentaire",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-smiling-male-dentist-with-dental-tools_23-2147862088.jpg",
              imageAlt: "Portrait of smiling male dentist with dental tools"
            }
          ]}
        />
      </div>

      <div id="metrics-plus-count" data-webild-section="MetricsPlusCount" data-webild-section-id="MetricsPlusCount-1" data-section="metrics-plus-count">
        <MetricsPlusCount
          title="L'innovation au service du soin"
          items={[
            {
              value: 3,
              suffix: "D",
              label: "Imagerie haute définition"
            },
            {
              value: 100,
              suffix: "%",
              label: "Sécurité et hygiène"
            },
            {
              value: 100,
              suffix: "%",
              label: "Diagnostics précis"
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialPhotoQuote" data-webild-section-id="TestimonialPhotoQuote-1" data-section="testimonial" data-scene>
        <TestimonialPhotoQuote
          items={[
            {
              quote: "Une prise en charge remarquable et sans douleur. L'équipe est à l'écoute.",
              name: "Léa Mercier",
              role: "Patiente"
            },
            {
              quote: "Enfin une clinique qui prend le temps de tout expliquer avec clarté.",
              name: "Maxime Bernard",
              role: "Patient"
            },
            {
              quote: "Des résultats magnifiques pour mon soin dentaire. Je recommande la clinique.",
              name: "Claire Moreau",
              role: "Patiente"
            }
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/waiting-room-lobby-with-empty-reception-counter-desk-give-help-support-patients-with-consultation-appointments-professional-treatment-space-with-checkup-visits-clinical-exam_482257-50526.jpg"
          imageAlt="Waiting room lobby with empty reception counter desk to give help and support to patients with consultation appointments. Professional treatment space with checkup visits and clinical exam."
          ariaLabel="Témoignages de nos patients"
        />
      </div>

      <div id="contact-plum-form" data-webild-section="ContactPlumForm" data-webild-section-id="ContactPlumForm-1" data-section="contact-plum-form">
        <ContactPlumForm
          title="Contactez la clinique"
          script="Rivaune"
          options={[
            "Consultation globale",
            "Esthétique dentaire",
            "Urgence dentaire",
            "Autre demande"
          ]}
          submitText="Envoyer"
          labels={{
            name: "Nom complet",
            email: "Courriel",
            enquiry: "Motif de consultation",
            message: "Message",
            sending: "Envoi...",
            sent: "Envoyé",
            error: "Erreur d'envoi",
            thanks: "Merci, nous vous répondrons sous 24h."
          }}
        />
      </div>
    </>
  );
}
