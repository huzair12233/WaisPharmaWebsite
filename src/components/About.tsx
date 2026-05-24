"use client";
import { useRef, useEffect } from "react";
import Image from "next/image";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import styles from "../styles/About.module.css";

gsap.registerPlugin(ScrollTrigger);

const values = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    ),
    title: "Scientific Rigour",
    desc: "Every formulation undergoes stringent quality checks rooted in pharmaceutical science.",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    ),
    title: "GMP Certified",
    desc: "Our manufacturing partners follow Good Manufacturing Practices for safe, consistent quality.",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M4.5 12a7.5 7.5 0 0015 0m-15 0a7.5 7.5 0 1115 0m-15 0H3m16.5 0H21m-1.5 0H12m-8.457 3.077l1.41-.513m14.095-5.13l1.41-.513M5.106 17.785l1.15-.964m11.49-9.642l1.149-.964M7.501 19.795l.75-1.3m7.5-12.99l.75-1.3m-6.063 16.658l.26-1.477m2.605-14.772l.26-1.477m0 17.726l-.26-1.477M10.698 4.614l-.26-1.477" />
      </svg>
    ),
    title: "Broad Portfolio",
    desc: "From antibiotics to supplements — a complete range for healthcare providers.",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: "Partner-First",
    desc: "We build long-term relationships with distributors and healthcare professionals.",
  },
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".aboutHeading", {
        y: 24,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: { trigger: ".aboutHeading", start: "top 82%", once: true },
      });

      gsap.from(".aboutCard", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: { trigger: ".aboutCards", start: "top 82%", once: true },
      });

      gsap.from(".aboutImage", {
        scale: 0.96,
        opacity: 0,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: { trigger: ".aboutImage", start: "top 82%", once: true },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className={styles.section}>
      <div className={`container ${styles.layout}`}>
        {/* ── Left: image ── */}
        <div className={`aboutImage ${styles.imageCol}`}>
          <div className={styles.imageWrap}>
            <Image
              src="/images/Lab.png"
              alt="Wais Pharma laboratory"
              fill
              sizes="(max-width: 900px) 100vw, 50vw"
              className={styles.image}
            />
            {/* Overlay gradient so text badge is readable */}
            <div className={styles.imageOverlay} />
          </div>

          {/* Floating trust badge */}
          <div className={styles.trustBadge}>
            <div className={styles.trustIcon}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 12l2 2 4-4M12 2l2.4 2.4H18l-.4 3.6 2.4 2.4-2.4 2.4L18 16h-3.6L12 18.4 9.6 16H6l.4-3.6L4 10l2.4-2.4L6 4h3.6L12 1.6z" />
              </svg>
            </div>
            <div>
              <span className={styles.trustTitle}>WHO-GMP</span>
              <span className={styles.trustSub}>Compliant Manufacturing</span>
            </div>
          </div>
        </div>

        {/* ── Right: text ── */}
        <div className={styles.textCol}>
          <span className="section-label aboutHeading">Who We Are</span>
          <h2 className="section-heading aboutHeading">
            Committed to <span className="accent">Healthcare</span>
            <br />
            Excellence
          </h2>

          <p className={styles.para}>
            Wais Pharma Private Limited is a dynamic pharmaceutical company
            dedicated to delivering high-quality, affordable medicines across
            therapeutic segments. We combine the latest pharmaceutical science
            with rigorous quality standards to improve patient outcomes.
          </p>
          <p className={styles.para}>
            With a growing portfolio spanning antibiotics, pain management,
            gastroenterology, antimalarials, and nutraceuticals — we serve
            healthcare providers across the region with trusted solutions.
          </p>

          {/* Value cards */}
          <div className={`aboutCards ${styles.cards}`}>
            {values.map((v) => (
              <div key={v.title} className={`aboutCard ${styles.card}`}>
                <div className={styles.cardIcon}>{v.icon}</div>
                <div>
                  <strong className={styles.cardTitle}>{v.title}</strong>
                  <p className={styles.cardDesc}>{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
