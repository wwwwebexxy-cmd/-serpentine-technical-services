import styles from "./Footer.module.css";
import Image from "next/image";
import {
  ADDRESS,
  COMPANY_NAME,
  COMPANY_NAME_AR,
  EMAIL,
  PHONE_NUMBERS,
  PO_BOX,
  SERVICE_AREAS,
  SITE_URL,
  WHATSAPP_URL,
} from "../lib/site-config";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.container}`}>
        <div className={styles.brand}>
          <div className={styles.logo}>
            <Image
              src="/serpentine-logo.png"
              alt="Serpentine Technical Services logo"
              width={734}
              height={882}
              className={styles.logoImage}
            />
          </div>
          <p className={styles.description}>
            Quality <span aria-hidden="true">•</span> Safety <span aria-hidden="true">•</span> Reliability
          </p>
          <p className={styles.arabicName} lang="ar" dir="rtl">{COMPANY_NAME_AR}</p>
        </div>

        <div className={styles.linksGroup}>
          <h4 className={styles.columnTitle}>Company</h4>
          <a href="#about" className={styles.link}>About</a>
          <a href="#services" className={styles.link}>Services</a>
          <a href="#license" className={styles.link}>License</a>
        </div>

        <div className={styles.linksGroup}>
          <h4 className={styles.columnTitle}>Visit Us</h4>
          <p className={styles.link}>{ADDRESS}</p>
          <p className={styles.link}>P.O. Box {PO_BOX}</p>
          <p className={styles.link}>{SERVICE_AREAS.join(", ")}</p>
        </div>

        <div className={styles.linksGroup}>
          <h4 className={styles.columnTitle}>Contact</h4>
          {PHONE_NUMBERS.map((phone) => (
            <a key={phone.href} href={phone.href} className={styles.link}>{phone.display}</a>
          ))}
          <a href={WHATSAPP_URL} className={styles.link} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          <a href={"mailto:" + EMAIL} className={styles.link}>{EMAIL}</a>
          <a href={SITE_URL} className={styles.link}>www.serpentinetechnical.ae</a>
        </div>
      </div>

      <div className={styles.bottomBar}>
        <p>&copy; {currentYear}{" "}{COMPANY_NAME}. All rights reserved.</p>
      </div>
    </footer>
  );
}
