"use client";
import { useRef, useEffect } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import styles from "../styles/Clients.module.css";

gsap.registerPlugin(ScrollTrigger);

const clients = [
  { name: "MedCore Distributors", initials: "MC" },
  { name: "HealthFirst Pharma",   initials: "HF" },
  { name: "Apex Medical Stores",  initials: "AM" },
  { name: "PharmaNet India",      initials: "PN" },
  { name: "CurePlus Healthcare",  initials: "CP" },
  { name: "VitalMed Supply",      initials: "VM" },
  { name: "NovaCare Solutions",   initials: "NC" },
  { name: "Prime Healthcare",     initials: "PH" },
];

const testimonials = [
  {
    quote:
      "Wais Pharma's consistent quality and reliable delivery have made them our preferred pharmaceutical partner. OWAMOX CV 625 has been a game-changer for our clinic.",
    name: "Dr. R. Sharma",
    title: "General Physician, Mumbai",
    initials: "RS",
  },
  {
    quote:
      "The product range is comprehensive, pricing is fair, and their team is always responsive. Highly recommend for any distributor looking for quality pharma.",
    name: "Mr. A. Patel",
    title: "Pharma Distributor, Gujarat",
    initials: "AP",
  },
  {
    quote:
      "OWAFLAM SP has become a staple in our pain management protocol. Excellent formulation and outstanding patient compliance.",
    name: "Dr. S. Menon",
    title: "Orthopedic Specialist, Pune",
    initials: "SM",
  },
];

export default function Clients() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".clientsHeading", {
        y: 24,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: { trigger: ".clientsHeading", start: "top 82%", once: true },
      });

      gsap.from(".clientLogo", {
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.07,
        ease: "power2.out",
        scrollTrigger: { trigger: ".clientsStrip", start: "top 82%", once: true },
      });

      gsap.from(".testimonialCard", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power2.out",
        scrollTrigger: { trigger: ".testimonialsGrid", start: "top 82%", once: true },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="clients" ref={sectionRef} className={styles.section}>
      <div className="container">
        <div className={`clientsHeading ${styles.header}`}>
          <span className="section-label">Trusted By</span>
          <h2 className="section-heading">
            Our <span className="accent">Partners & Clients</span>
          </h2>
          <p className={styles.subtext}>
            Healthcare professionals and distributors across India trust
            Wais Pharma for consistent quality and reliable supply.
          </p>
        </div>

        {/* Logo strip */}
        <div className={`clientsStrip ${styles.logoStrip}`}>
          {clients.map((client) => (
            <div key={client.name} className={`clientLogo ${styles.logoCard}`}>
              <div className={styles.logoInitials}>{client.initials}</div>
              <span className={styles.clientName}>{client.name}</span>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className={styles.divider} />

        {/* Testimonials */}
        <div className={`testimonialsGrid ${styles.testimonials}`}>
          {testimonials.map((t) => (
            <div key={t.name} className={`testimonialCard ${styles.testimonialCard}`}>
              {/* Quote mark */}
              <div className={styles.quoteIcon} aria-hidden="true">
                <svg width="28" height="20" viewBox="0 0 28 20" fill="none">
                  <path d="M0 20V12.5C0 5.596 3.596 1.596 10.789 0l1.422 2.308C9.058 3.192 7.327 4.827 6.5 7.5H11V20H0zm17 0V12.5C17 5.596 20.596 1.596 27.789 0l1.422 2.308C26.058 3.192 24.327 4.827 23.5 7.5H28V20H17z" fill="currentColor" />
                </svg>
              </div>
              <p className={styles.quoteText}>{t.quote}</p>
              <div className={styles.author}>
                <div className={styles.authorAvatar}>{t.initials}</div>
                <div>
                  <strong className={styles.authorName}>{t.name}</strong>
                  <span className={styles.authorTitle}>{t.title}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
