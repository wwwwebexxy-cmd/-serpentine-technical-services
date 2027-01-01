import styles from "./About.module.css";
import Image from "next/image";
import ScrollReveal from "./ScrollReveal";

const licenseDetails = [
  ["Licensed by", "Dubai Department of Economy and Tourism"],
  ["License No.", "770937"],
  ["Commercial Register No.", "2972804"],
  ["DCCI No.", "280039"],
  ["Legal type", "Limited Liability Company, Single Owner"],
  ["Issue date", "23/11/2016"],
  ["Expiry date", "22/11/2027"],
];

export default function About() {
  return (
    <section id="about" className={styles.aboutSection}>
      <div className={`container ${styles.container}`}>
        <div className={styles.imageWrapper}>
          <ScrollReveal direction="right" className={styles.imageMain}>
            <Image
              src="/images/serpentine/about-team.webp"
              alt="Illustrative Serpentine-style technical services team wearing safety PPE"
              fill
              sizes="(max-width: 768px) 80vw, 40vw"
              className={styles.aboutImage}
            />
          </ScrollReveal>
          <ScrollReveal direction="left" delay={0.3} className={styles.imageOverlap}>
            <Image
              src="/images/serpentine/about-equipment.webp"
              alt="Illustrative technical cleaning equipment prepared at a UAE worksite"
              fill
              sizes="(max-width: 768px) 65vw, 32vw"
              className={styles.aboutImage}
            />
          </ScrollReveal>
        </div>
        <div className={styles.textContent}>
          <ScrollReveal direction="up" delay={0.1}>
            <h2 className="section-title text-gradient" style={{ textAlign: 'left', margin: 0 }}>About Us</h2>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={0.2}>
            <h3 className={styles.heading}>Technical Services in Dubai, UAE</h3>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={0.3}>
            <p className={styles.paragraph}>
              Serpentine Technical Services L.L.C provides professional technical, cleaning and contracting services for residential, commercial, industrial and facility-management clients across the UAE. Our team works with proper safety PPE, quality equipment and clear before / after reporting for every job.
            </p>
          </ScrollReveal>
        </div>
      </div>

      <div className={"container " + styles.licensePanel} id="license">
        <ScrollReveal direction="up">
          <h3 className={styles.licenseTitle}>Trade License</h3>
        </ScrollReveal>
        <dl className={styles.licenseGrid}>
          {licenseDetails.map(([label, value]) => (
            <div className={styles.licenseItem} key={label}>
              <dt className={styles.licenseLabel}>{label}</dt>
              <dd className={styles.licenseValue}>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
