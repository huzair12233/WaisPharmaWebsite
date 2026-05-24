"use client";
import Image from "next/image";
import styles from "../styles/Footer.module.css";

const productLinks = [
  "OWAMOX CV 625", "OWACEF O", "OWAFLAM SP", "OWACID DSR",
  "OWACAL D", "OWAVIT", "OWARID 80", "OWACAL D Sachet",
];

const quickLinks = [
  { label: "Home",           href: "#hero" },
  { label: "About Us",       href: "#about" },
  { label: "Products",       href: "#products" },
  { label: "Why Choose Us",  href: "#why-us" },
  { label: "Clients",        href: "#clients" },
  { label: "Contact",        href: "#contact" },
];

const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
  e.preventDefault();
  document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" });
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          {/* Brand column */}
          <div className={styles.brandCol}>
            <a href="#hero" onClick={(e) => handleNavClick(e, "#hero")} className={styles.logoLink}>
              <Image
                src="/images/Logo.png"
                alt="Wais Pharma Private Limited"
                width={120}
                height={42}
                className={styles.logo}
              />
            </a>
            <p className={styles.brandDesc}>
              Delivering quality-certified pharmaceutical formulations across
              therapeutic segments. Science that heals, care that lasts.
            </p>
            <div className={styles.contactInfo}>
              <a href="mailto:waispharma07@gmail.com" className={styles.contactLink}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                waispharma07@gmail.com
              </a>
              <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer" className={styles.contactLink}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                WhatsApp Us
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div className={styles.linksCol}>
            <h4 className={styles.colTitle}>Quick Links</h4>
            <ul className={styles.linkList}>
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={styles.footerLink}
                    onClick={(e) => handleNavClick(e, link.href)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div className={styles.linksCol}>
            <h4 className={styles.colTitle}>Our Products</h4>
            <ul className={styles.linkList}>
              {productLinks.map((p) => (
                <li key={p}>
                  <a
                    href="#products"
                    className={styles.footerLink}
                    onClick={(e) => handleNavClick(e, "#products")}
                  >
                    {p}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Certifications */}
          <div className={styles.badgeCol}>
            <h4 className={styles.colTitle}>Certifications</h4>
            <div className={styles.badges}>
              {[
                { icon: "✓", title: "WHO-GMP",    sub: "Compliant" },
                { icon: "⬡", title: "Quality",     sub: "Assured" },
                { icon: "✦", title: "Regulatory",  sub: "Compliant" },
              ].map((b) => (
                <div key={b.title} className={styles.badge}>
                  <div className={styles.badgeIcon}>{b.icon}</div>
                  <div>
                    <span className={styles.badgeTitle}>{b.title}</span>
                    <span className={styles.badgeSub}>{b.sub}</span>
                  </div>
                </div>
              ))}
            </div>

            <a
              href="#contact"
              className={styles.footerCta}
              onClick={(e) => handleNavClick(e, "#contact")}
            >
              Partner With Us
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className={styles.bottomBar}>
          <div className={styles.divider} />
          <div className={styles.bottomRow}>
            <p className={styles.copyright}>
              © {year} Wais Pharma Private Limited. All rights reserved.
            </p>
            <p className={styles.disclaimer}>
              For healthcare professionals and distributors only.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
