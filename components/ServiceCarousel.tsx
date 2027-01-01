"use client";

import styles from "./ServiceCarousel.module.css";
import ScrollReveal from "./ScrollReveal";
import Image from "next/image";
import { getServiceWhatsAppUrl } from "../lib/site-config";
import { serviceActivities } from "./services-data";

export default function ServiceCarousel() {
  return (
    <section className="py-20" id="services">
      <div className="container mb-12">
        <ScrollReveal direction="up" delay={0.1}>
          <h2 className="section-title text-gradient text-center">Major Activities</h2>
        </ScrollReveal>
        <ScrollReveal direction="up" delay={0.2}>
          <p className="section-subtitle text-center mx-auto">
            Licensed technical services in Dubai, serving Dubai, Abu Dhabi and Sharjah.
          </p>
        </ScrollReveal>
      </div>

      <div className={styles.gridContainer} role="region" aria-label="Licensed activities grid">
        <div className={styles.grid}>
          {serviceActivities.map((service) => (
              <article
                key={service.title}
                className={styles.card}
              >
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  sizes="(max-width: 768px) calc(100vw - 2rem), (max-width: 1100px) 50vw, 25vw"
                  className={styles.cardImage}
                />
                <div className={styles.overlay}>
                  <h3 className={styles.cardTitle}>{service.title}</h3>
                  <p className={styles.cardArabic} lang="ar" dir="rtl">{service.arabic}</p>
                  <a
                    href={getServiceWhatsAppUrl(service.title)}
                    className={styles.whatsappButton}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={"Enquire on WhatsApp about " + service.title}
                  >
                    Enquire on WhatsApp
                  </a>
                </div>
              </article>
          ))}
        </div>
      </div>
    </section>
  );
}
