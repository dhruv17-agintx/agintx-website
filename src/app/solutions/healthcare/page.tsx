import type { Metadata } from "next";
import Link from "next/link";
import { HEALTHCARE_PRODUCTS } from "@/data/healthcare-products";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Healthcare payments & integration",
  description:
    "Try ten examples of how agents check insurance coverage, reconcile payments and exchange records using synthetic data.",
};

export default function HealthcareSolutionsPage() {
  return (
    <>
      <section className={styles.hero}>
        <div className="container">
          <div className="eyebrow">Healthcare demos</div>
          <h1 className="text-display">Healthcare payments and integration</h1>
          <p className={`text-body-lg text-secondary ${styles.heroDesc}`}>
            Follow an eligibility check, investigate a rejected claim or
            reconcile a payment. These demos use synthetic patient records.
          </p>
          <div
            style={{
              display: "flex",
              gap: 12,
              marginTop: 28,
              flexWrap: "wrap",
            }}
          >
            <Link
              href={HEALTHCARE_PRODUCTS[0].demoHref}
              className="btn btn-primary btn-lg"
              id="hc-launch-first"
            >
              Try an eligibility check
            </Link>
            <Link
              href="/demo?product=healthcare-uhic"
              className="btn btn-secondary btn-lg"
            >
              Request a demo
            </Link>
          </div>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          <h2 className="text-h2" style={{ marginBottom: 28 }}>
            Choose a workflow
          </h2>
          <div className={styles.grid}>
            {HEALTHCARE_PRODUCTS.map((p) => (
              <Link
                key={p.slug}
                href={p.demoHref}
                className={styles.card}
                id={`hc-card-${p.slug}`}
              >
                <div className={styles.cardTop}>
                  <span className={styles.num}>{p.number}</span>
                </div>
                <div className={styles.domain}>{p.domain}</div>
                <h3 className={styles.name}>{p.name}</h3>
                <p className={styles.summary}>{p.summary}</p>
                <span className={styles.cta}>Open demo →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.medicine}>
        <div className="container">
          <div className={styles.medicineInner}>
            <div>
              <div className="eyebrow">Also in healthcare</div>
              <h2 className="text-h3">Clinical operations</h2>
              <p
                className="text-body text-secondary"
                style={{ marginTop: 8, maxWidth: 520 }}
              >
                Prior authorization, clinical documentation, and care gap
                reviews.
              </p>
            </div>
            <Link href="/solutions/medicine" className="btn btn-secondary">
              Explore clinical workflows
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
