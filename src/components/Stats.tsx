"use client";
import { useRef, useEffect } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import styles from "../styles/Stats.module.css";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { end: 8,    suffix: "+", label: "Product Lines",       desc: "Across key therapeutic categories" },
  { end: 5,    suffix: "",  label: "Therapeutic Areas",   desc: "Antibiotics, pain, gastro & more" },
  { end: 100,  suffix: "%", label: "Quality Assured",     desc: "Rigorous in-process quality checks" },
  { end: 3,    suffix: "+", label: "Years of Excellence", desc: "Growing portfolio, trusted partners" },
];

export default function Stats() {
  const sectionRef = useRef<HTMLElement>(null);
  const numRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      stats.forEach((stat, i) => {
        const el = numRefs.current[i];
        if (!el) return;

        const obj = { value: 0 };
        gsap.to(obj, {
          value: stat.end,
          duration: 2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            once: true,
          },
          onUpdate() {
            el.textContent = Math.round(obj.value).toString();
          },
        });
      });

      /* Staggered card entrance */
      gsap.from(".statsCard", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="stats" ref={sectionRef} className={styles.section}>
      <div className="container">
        <div className={styles.grid}>
          {stats.map((stat, i) => (
            <div key={stat.label} className={`statsCard ${styles.card}`}>
              <div className={styles.number}>
                <span
                  ref={(el) => { numRefs.current[i] = el; }}
                  className={styles.countNum}
                >
                  0
                </span>
                <span className={styles.suffix}>{stat.suffix}</span>
              </div>
              <div className={styles.divider} />
              <strong className={styles.label}>{stat.label}</strong>
              <p className={styles.desc}>{stat.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
