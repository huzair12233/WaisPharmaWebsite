"use client";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import type { Transition } from "framer-motion";
import Image from "next/image";
import styles from "../styles/Hero.module.css";

/* Load the 3D canvas only on client — no SSR */
const HeroCapsule = dynamic(() => import("./three/HeroCapsule"), {
  ssr: false,
  loading: () => (
    <div className={styles.capsuleFallback}>
      <Image
        src="/images/Capsule.png"
        alt="Pharmaceutical capsule"
        width={320}
        height={320}
        className={styles.capsuleStatic}
        priority
      />
    </div>
  ),
});

const ease: Transition["ease"] = [0.16, 1, 0.3, 1];

function fadeUpProps(delay: number) {
  return {
    initial: { opacity: 0, y: 32 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay, ease } as Transition,
  };
}

export default function Hero() {
  const scrollToProducts = (e: React.MouseEvent) => {
    e.preventDefault();
    document.querySelector("#products")?.scrollIntoView({ behavior: "smooth" });
  };
  const scrollToAbout = (e: React.MouseEvent) => {
    e.preventDefault();
    document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className={styles.hero}>
      {/* Background radial glow — top-right corner */}
      <div className={styles.bgGlow} aria-hidden="true" />

      <div className={`container ${styles.layout}`}>
        {/* ── Left: text column ── */}
        <div className={styles.textCol}>
          <motion.span className="section-label" {...fadeUpProps(0.15)}>
            Wais Pharma Private Limited
          </motion.span>

          <motion.h1 className={styles.headline} {...fadeUpProps(0.3)}>
            Science That
            <br />
            <em className={styles.headlineItalic}>Heals Lives.</em>
          </motion.h1>

          <motion.p className={styles.subtext} {...fadeUpProps(0.48)}>
            Trusted pharmaceutical formulations crafted for efficacy,
            safety, and a healthier tomorrow. GMP-certified. Quality-assured.
          </motion.p>

          <motion.div className={styles.ctas} {...fadeUpProps(0.62)}>
            <a href="#products" className="btn-primary" onClick={scrollToProducts}>
              Explore Products
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a href="#about" className="btn-outline" onClick={scrollToAbout}>
              Our Story
            </a>
          </motion.div>

          {/* Trust badges */}
          <motion.div className={styles.badges} {...fadeUpProps(0.78)}>
            {[
              { value: "8+",   label: "Product Lines" },
              { value: "5",    label: "Therapeutic Areas" },
              { value: "GMP",  label: "Certified" },
              { value: "100%", label: "Quality Assured" },
            ].map((b) => (
              <div key={b.label} className={styles.badge}>
                <span className={styles.badgeValue}>{b.value}</span>
                <span className={styles.badgeLabel}>{b.label}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* ── Right: 3D canvas ── */}
        <motion.div
          className={styles.visualCol}
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.4, ease } as Transition}
          aria-hidden="true"
        >
          <HeroCapsule />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        className={styles.scrollCta}
        aria-label="Scroll down"
        onClick={() => document.querySelector("#stats")?.scrollIntoView({ behavior: "smooth" })}
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className={styles.scrollLine} />
        <span className={styles.scrollText}>Scroll</span>
      </motion.button>
    </section>
  );
}
