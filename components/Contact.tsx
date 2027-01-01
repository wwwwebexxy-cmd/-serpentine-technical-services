import { FaEnvelope, FaMapMarkerAlt, FaPhoneAlt, FaWhatsapp, FaGlobe } from "react-icons/fa";
import ScrollReveal from "./ScrollReveal";
import styles from "./Contact.module.css";
import {
  ADDRESS,
  EMAIL,
  MAP_EMBED_URL,
  MAP_LINK,
  PHONE_NUMBERS,
  PO_BOX,
  SERVICE_AREAS,
  SITE_URL,
  WHATSAPP_URL,
} from "../lib/site-config";

export default function Contact() {
  return (
    <section id="contact" className={styles.contactSection}>
      <div className={"container " + styles.container}>
        <div className={styles.infoColumn}>
          <ScrollReveal direction="right" delay={0.1}>
            <div className={styles.infoBlock}>
              <span className={styles.icon} aria-hidden="true"><FaPhoneAlt /></span>
              <div className={styles.phoneNumbers} aria-label="Call Serpentine Technical Services">
                {PHONE_NUMBERS.map((phone) => (
                  <a
                    className={styles.infoText}
                    href={phone.href}
                    aria-label={"Call " + phone.display}
                    key={phone.href}
                  >
                    {phone.display}
                  </a>
                ))}
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={0.2}>
            <div className={styles.infoBlock}>
              <span className={styles.icon} aria-hidden="true"><FaMapMarkerAlt /></span>
              <div className={styles.contactDetails}>
                <p className={styles.address}>{ADDRESS}</p>
                <p className={styles.detailLine}>P.O. Box {PO_BOX}</p>
                <p className={styles.detailLine}>
                  Service areas: {SERVICE_AREAS.join(", ")}
                </p>
                <a className={styles.detailLink} href={"mailto:" + EMAIL}>
                  <FaEnvelope aria-hidden="true" />
                  {EMAIL}
                </a>
                <a className={styles.detailLink} href={SITE_URL}>
                  <FaGlobe aria-hidden="true" />
                  www.serpentinetechnical.ae
                </a>
                <a
                  className={styles.detailLink}
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaWhatsapp aria-hidden="true" />
                  WhatsApp
                </a>
                <a
                  className={styles.mapLink}
                  href={MAP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open map
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>

        <div className={styles.mapColumn}>
          <iframe
            src={MAP_EMBED_URL}
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            title="Temporary map location for Trade Centre First, Dubai"
            className={styles.mapIframe}
          />
        </div>
      </div>
    </section>
  );
}
