"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { WHATSAPP_URL } from "../lib/site-config";
import styles from "./Hero.module.css";
import ScrollReveal from "./ScrollReveal";

const heroSlides = [
  { src: "/images/serpentine/hero-1.webp", alt: "" },
  { src: "/images/serpentine/hero-2.webp", alt: "" },
  { src: "/images/serpentine/hero-3.webp", alt: "" },
];

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <section id="home" className={styles.heroSection}>
      <div className={styles.heroMedia} aria-hidden="true">
        {heroSlides.map((slide, index) => (
          <Image
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            fill
            sizes="100vw"
            preload={index === 0}
            className={[
              styles.heroImage,
              index === 0
                ? styles.heroImageSlideOne
                : index === 1
                  ? styles.heroImageSlideTwo
                  : styles.heroImageSlideThree,
              index === activeSlide ? styles.activeSlide : "",
            ].join(" ")}
          />
        ))}
        <div className={styles.heroOverlay} />
      </div>

      <div className={styles.overlayContent}>
        <ScrollReveal direction="up" delay={0.2}>
          <p className={styles.eyebrow}>Licensed Technical Services Company in UAE</p>
          <h1 className={styles.title}>Serpentine Technical Services L.L.C</h1>
        </ScrollReveal>
      </div>

      <div className={styles.overlayContentRight}>
        <ScrollReveal direction="up" delay={0.4}>
          <p className={styles.subtitle}>
            High Pressure Jetting, Swimming Pool Installation &amp; Maintenance,
            Tanks Cleaning, Sewage &amp; Drainage Contracting and Building Cleaning
          </p>
        </ScrollReveal>
        <ScrollReveal direction="up" delay={0.6}>
          <div className={styles.ctaGroup}>
            <a
              href={WHATSAPP_URL}
              className={styles.primaryBtn}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp Enquiry
            </a>
            <a href="#services" className={styles.secondaryBtn}>
              Our Services
            </a>
          </div>
        </ScrollReveal>
      </div>

      <div className={styles.heroDots} role="group" aria-label="Choose hero image">
        {heroSlides.map((slide, index) => (
          <button
            key={slide.src}
            type="button"
            className={[
              styles.heroDot,
              index === activeSlide ? styles.activeDot : "",
            ].join(" ")}
            aria-label={"Show image " + (index + 1)}
            aria-current={index === activeSlide ? "true" : undefined}
            onClick={() => setActiveSlide(index)}
          />
        ))}
      </div>

      <div className={styles.wavyDivider} aria-hidden="true">
        <svg viewBox="0 0 1440 100" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,50 C320,150 420,-50 740,50 C1060,150 1160,-50 1440,50 L1440,100 L0,100 Z" fill="var(--background)" />
        </svg>
      </div>
    </section>
  );
}
