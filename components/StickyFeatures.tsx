"use client";

import Image from "next/image";
import ScrollReveal from "./ScrollReveal";
import styles from "./StickyFeatures.module.css";
import { galleryActivities } from "./services-data";

type ScrollingServiceCopy = {
  title?: string;
  shortDescriptor?: string;
  description?: string;
  points: [string, string, string];
};

const scrollingServiceCopy: ScrollingServiceCopy[] = [
  {
    description: "GRP / RCP tank cleaning with disinfection and sanitization.",
    points: [
      "GRP / RCP tank cleaning",
      "Disinfection & sanitization",
      "Safety PPE & confined-space care",
    ],
  },
  {
    description:
      "Drainage jetting, blockage clearing, sewage and storm line cleaning, sump pit cleaning and vacuum coordination. Clear flow, no bad smell, before / after proof.",
    points: [
      "High-pressure jetting & blockage clearing",
      "Sewage / storm line & sump pit cleaning",
      "Before / after work pictures",
    ],
  },
  {
    description:
      "Pool installation support, deep cleaning, green-to-clean treatment, filter cleaning, tile scrubbing, chemical balancing and regular maintenance.",
    points: [
      "Green-to-crystal-clear pool cleaning",
      "Chemical balancing & testing",
      "Weekly / monthly maintenance",
    ],
  },
  {
    description:
      "Plumbing and sanitary installation for property water-supply and sanitary systems.",
    points: [
      "Water-supply and drainage pipe installation",
      "Sanitary fixture installation and replacement",
      "Leak checks and plumbing maintenance",
    ],
  },
  {
    title: "Air-Conditioning, Ventilation & Air Filtration Systems",
    description:
      "Installation and maintenance of air-conditioning, ventilation and air filtration systems.",
    points: [
      "AC installation & maintenance",
      "Ventilation system installation & servicing",
      "Air filtration system installation & maintenance",
    ],
  },
  {
    points: [
      "Floor and wall tile installation",
      "Tile replacement and repair",
      "Grouting and finishing",
    ],
  },
  {
    description:
      "Building entrance, facade glass, marble floor, parking, common area and post-construction deep cleaning with professional machines.",
    points: [
      "Facade & glass cleaning",
      "Marble / floor deep cleaning",
      "Post-construction cleaning",
    ],
  },
  {
    points: [
      "Pump and motor equipment installation / maintenance",
      "Control panel and equipment checks",
      "Electromechanical equipment servicing",
    ],
  },
  {
    points: [
      "Wall surface preparation",
      "Internal & external plaster application",
      "Plaster repair and smooth finishing",
    ],
  },
  {
    points: [
      "Interior & exterior painting",
      "Surface preparation, putty & primer",
      "Final coats and touch-ups",
    ],
  },
  {
    description:
      "Drainage jetting, blockage clearing, sewage and storm line cleaning, sump pit cleaning and vacuum coordination.",
    points: [
      "High-pressure jetting & blockage clearing",
      "Sewage / storm line cleaning",
      "Sump pit cleaning and before / after work pictures",
    ],
  },
  {
    shortDescriptor: "Mosaic Tiles • Grouting • Waterproofing",
    description:
      "New mosaic tile installation, broken tile replacement, epoxy grouting, waterproofing, coping stone, pool deck tiles and full pool renovation.",
    points: [
      "Mosaic tile installation",
      "Broken tile & grout repair",
      "Waterproofing before tiling",
    ],
  },
  {
    shortDescriptor: "Pump • Filter • Chlorinator",
    description:
      "Pump, sand / cartridge filter, chlorinator / salt system, UV, heater and chiller, lights, piping, valves, control panel and automation installation and maintenance.",
    points: [
      "Pump & filter installation / replacement",
      "Chlorinator & salt system",
      "Annual maintenance contract (AMC)",
    ],
  },
];

// Keep the existing descriptions paired with the cards in the new gallery order.
const scrollingServiceCopyOrder = [0, 1, 2, 11, 12, 3, 7, 4, 10, 6, 5, 8, 9];

const amcCards = [
  {
    title: "Pool Cleaning & Chemical Treatment (AMC)",
    image: "/images/serpentine/amc-pool.webp",
    alt: "Illustrative swimming pool cleaning and water testing at a UAE villa",
    details:
      "Weekly or monthly cleaning, vacuuming, brushing, skimming, filter backwash, and chlorine / pH / alkalinity testing and balancing.",
  },
  {
    title: "Waste Line & Sump Pit Cleaning (AMC)",
    image: "/images/serpentine/amc-drainage.webp",
    alt: "Illustrative sump pit cleaning with a vacuum tanker hose and safety barricades",
    details:
      "Jetting, blockage clearing, grease and sludge removal, sump pit cleaning, pump area washing and disinfection.",
  },
];

const reasons = [
  "Licensed activities in Dubai, UAE",
  "Trained team with safety PPE",
  "Before / after photos and job report",
  "Fast emergency response",
];

const workSteps = [
  {
    title: "Site Inspection",
    description: "Check condition and take before photos.",
  },
  {
    title: "Safety Setup",
    description: "PPE, barricade and equipment check.",
  },
  {
    title: "Work Execution",
    description: "Jetting, cleaning, tiling or installation as per scope.",
  },
  {
    title: "Quality Check",
    description: "Flow / cleanliness check and after photos.",
  },
  {
    title: "Handover",
    description: "Area cleaned and job report shared.",
  },
];

export default function StickyFeatures() {
  return (
    <section id="features" className={styles.sectionContainer}>
      <div className="container">
        <div className={styles.serviceIntro}>
          <ScrollReveal direction="up" delay={0.1}>
            <p className={styles.arabicEyebrow} lang="ar" dir="rtl">
              خدماتنا في الإمارات
            </p>
            <h2 className={styles.serviceTitle}>Our Service Area</h2>
            <p className={styles.description}>All Over UAE</p>
          </ScrollReveal>
        </div>

        <div className={styles.serviceImages}>
          {amcCards.map((card, index) => (
            <ScrollReveal key={card.title} direction="up" delay={0.2 + index * 0.1}>
              <article className={styles.serviceCard}>
                <figure className={styles.serviceImageCard}>
                  <Image
                    src={card.image}
                    alt={card.alt}
                    width={1200}
                    height={800}
                    sizes="(max-width: 700px) 100vw, 50vw"
                    className={styles.serviceImage}
                  />
                  <figcaption className={styles.serviceCaption}>
                    <span>{card.title}</span>
                  </figcaption>
                </figure>
                <p className={styles.serviceCardDescription}>{card.details}</p>
              </article>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal direction="up" delay={0.2}>
          <div
            className={styles.sliderContainer}
            role="region"
            aria-label="Technical services gallery"
            tabIndex={0}
          >
            <div className={styles.sliderTrack}>
              {[...galleryActivities, ...galleryActivities].map((item, index) => {
                const duplicate = index >= galleryActivities.length;
                const copyIndex = scrollingServiceCopyOrder[index % galleryActivities.length];
                const copy = scrollingServiceCopy[copyIndex];
                return (
                  <article
                    key={item.title + "-" + index}
                    className={[
                      styles.slideCard,
                      duplicate ? styles.duplicateCard : "",
                    ].join(" ")}
                    aria-hidden={duplicate}
                  >
                    <Image
                      src={item.image}
                      alt={duplicate ? "" : item.imageAlt}
                      width={350}
                      height={280}
                      sizes="(max-width: 768px) 280px, 350px"
                      className={styles.slideImage}
                    />
                    <div className={styles.slideContent}>
                      <h3 className={styles.slideTitle}>{copy.title ?? item.title}</h3>
                      {copy.shortDescriptor && (
                        <p className={styles.slideDescriptor}>{copy.shortDescriptor}</p>
                      )}
                      {copy.description && (
                        <p className={styles.slideDesc}>{copy.description}</p>
                      )}
                      <ul className={styles.slidePoints}>
                        {copy.points.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </ScrollReveal>

        <div className={styles.whyChooseSection}>
          <div className={styles.whyChooseImage}>
            <Image
              src="/images/serpentine/why-choose-us.webp"
              alt="Illustrative technical-services team reviewing a site plan on a tablet"
              width={1200}
              height={900}
              sizes="(max-width: 700px) 100vw, 50vw"
              className={styles.whyImage}
            />
          </div>
          <div className={styles.whyChooseContent}>
            <ScrollReveal direction="up">
              <h2 className={styles.subsectionTitle}>Why Choose Us</h2>
              <ul className={styles.reasonsList}>
                {reasons.map((reason) => (
                  <li key={reason}>{reason}</li>
                ))}
              </ul>
            </ScrollReveal>
          </div>
        </div>

        <div className={styles.workMethodSection}>
          <h2 className={styles.subsectionTitle}>How We Work</h2>
          <ol className={styles.workMethodGrid}>
            {workSteps.map((step, index) => (
              <li className={styles.workStep} key={step.title}>
                <span className={styles.stepNumber}>0{index + 1}</span>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepDescription}>{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
