"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { FaWhatsapp } from "react-icons/fa";
import { COMPANY_NAME } from "../lib/site-config";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className={styles.navbar} aria-label="Main navigation">
      <div className={styles.navContainer}>
        <div className={styles.logo}>
          <Link href="#home" className={styles.logoLink} aria-label={COMPANY_NAME + " home"}>
            <Image
              src="/serpentine-logo.png"
              alt=""
              width={734}
              height={882}
              className={styles.logoImage}
            />
            <span className={styles.logoText}>Serpentine Technical</span>
          </Link>
        </div>

        {/* Mobile Toggle Button */}
        <button
          className={styles.mobileToggle}
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="primary-navigation"
        >
          {isOpen ? "✕" : "☰"}
        </button>

        <div id="primary-navigation" className={`${styles.navLinks} ${isOpen ? styles.navLinksOpen : ''}`}>
          <Link href="#home" className={styles.navLink} onClick={() => setIsOpen(false)}>Home</Link>
          <Link href="#about" className={styles.navLink} onClick={() => setIsOpen(false)}>About</Link>
          <Link href="#services" className={styles.navLink} onClick={() => setIsOpen(false)}>Services</Link>
          <Link href="#contact" className={styles.navLink} onClick={() => setIsOpen(false)}>Contact</Link>
          <a
            href="https://wa.me/971521112596"
            className={styles.whatsappConsult}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsOpen(false)}
          >
            <FaWhatsapp aria-hidden="true" />
            <span>WhatsApp Consult</span>
          </a>
        </div>
      </div>
    </nav>
  );
}
