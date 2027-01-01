"use client";

import Image from "next/image";
import ScrollReveal from "./ScrollReveal";
import styles from "./StickyFeatures.module.css";
import { galleryActivities } from "./services-data";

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
            <p className={styles.description}>Dubai, Abu Dhabi and Sharjah.</p>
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
                      <h3 className={styles.slideTitle}>{item.title}</h3>
                      <p className={styles.slideDesc}>{item.category}</p>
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
