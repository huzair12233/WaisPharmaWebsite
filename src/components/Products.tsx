"use client";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import styles from "../styles/Products.module.css";

gsap.registerPlugin(ScrollTrigger);

const categories = ["All", "Antibiotics", "Pain Relief", "Gastro", "Supplements", "Antimalarial"];

const products = [
  {
    id: 1,
    brand: "OWAMOX CV 625",
    generic: "Amoxicillin + Potassium Clavulanate 625",
    category: "Antibiotics",
    use: "Broad-spectrum antibiotic for respiratory, urinary & skin infections",
    tag: "Bestseller",
  },
  {
    id: 2,
    brand: "OWACEF O",
    generic: "Cefixime + Ofloxacin",
    category: "Antibiotics",
    use: "Combination antibiotic for GI and urogenital infections",
    tag: null,
  },
  {
    id: 3,
    brand: "OWAFLAM SP",
    generic: "Aceclofenac + Paracetamol + Serratiopeptidase",
    category: "Pain Relief",
    use: "Anti-inflammatory analgesic with enzyme for rapid pain & swelling relief",
    tag: "Popular",
  },
  {
    id: 4,
    brand: "OWACID DSR",
    generic: "Pantoprazole + Domperidone SR",
    category: "Gastro",
    use: "Proton pump inhibitor with prokinetic for GERD and acidity",
    tag: null,
  },
  {
    id: 5,
    brand: "OWACAL D",
    generic: "Calcium + Vitamin D3",
    category: "Supplements",
    use: "Essential calcium & D3 for bone strength and mineral balance",
    tag: null,
  },
  {
    id: 6,
    brand: "OWAVIT",
    generic: "Multivitamin + Multimineral + Antioxidant",
    category: "Supplements",
    use: "Complete micronutrient support for daily wellness and immunity",
    tag: "New",
  },
  {
    id: 7,
    brand: "OWARID 80",
    generic: "Artemether + Lumefantrine",
    category: "Antimalarial",
    use: "WHO-recommended combination therapy for uncomplicated malaria",
    tag: null,
  },
  {
    id: 8,
    brand: "OWACAL D Sachet",
    generic: "Vitamin D3 Sachet",
    category: "Supplements",
    use: "High-dose Vitamin D3 in convenient sachet form for deficiency correction",
    tag: null,
  },
];

/* Map category to a pill accent color using CSS variables */
const categoryColor: Record<string, string> = {
  Antibiotics:   "var(--color-navy)",
  "Pain Relief": "#A05C00",
  Gastro:        "var(--color-primary)",
  Supplements:   "#6B7A2A",
  Antimalarial:  "#7C3C2A",
};

export default function Products() {
  const [activeCategory, setActiveCategory] = useState("All");
  const sectionRef = useRef<HTMLElement>(null);

  const filtered =
    activeCategory === "All"
      ? products
      : products.filter((p) => p.category === activeCategory);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".productsHeading", {
        y: 24,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: { trigger: ".productsHeading", start: "top 82%", once: true },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="products" ref={sectionRef} className={styles.section}>
      <div className={`container`}>
        {/* Header */}
        <div className={`productsHeading ${styles.header}`}>
          <span className="section-label">Our Portfolio</span>
          <h2 className="section-heading">
            Pharmaceutical <span className="accent">Products</span>
          </h2>
          <p className={styles.subtext}>
            Quality-certified formulations across key therapeutic areas,
            designed for clinical efficacy and patient safety.
          </p>
        </div>

        {/* Filter tabs */}
        <div className={styles.filters} role="tablist" aria-label="Product categories">
          {categories.map((cat) => (
            <button
              key={cat}
              role="tab"
              aria-selected={activeCategory === cat}
              className={`${styles.filterBtn} ${activeCategory === cat ? styles.filterActive : ""}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div className={styles.grid} layout>
          <AnimatePresence mode="popLayout">
            {filtered.map((product, i) => (
              <motion.article
                key={product.id}
                className={styles.card}
                layout
                initial={{ opacity: 0, y: 24, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.45, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -4, transition: { duration: 0.22 } }}
              >
                {/* Green top-border accent appears on hover */}
                <div className={styles.cardAccent} />

                {/* Card image — capsule */}
                <div className={styles.cardImage}>
                  <Image
                    src="/images/Capsule.png"
                    alt={product.brand}
                    width={72}
                    height={72}
                    className={styles.cardImg}
                  />
                  {product.tag && (
                    <span className={styles.tag}>{product.tag}</span>
                  )}
                </div>

                {/* Content */}
                <div className={styles.cardBody}>
                  <h3 className={styles.brandName}>{product.brand}</h3>
                  <p className={styles.genericName}>{product.generic}</p>
                  <p className={styles.useCase}>{product.use}</p>
                </div>

                {/* Footer */}
                <div className={styles.cardFooter}>
                  <span
                    className={styles.categoryPill}
                    style={{ "--pill-color": categoryColor[product.category] } as React.CSSProperties}
                  >
                    {product.category}
                  </span>
                  <a
                    href="#contact"
                    className={styles.enquireBtn}
                    onClick={(e) => {
                      e.preventDefault();
                      document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    Enquire
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                      <path d="M2.5 6h7M6.5 3l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </a>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
