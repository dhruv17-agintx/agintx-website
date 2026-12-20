import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  INDUSTRY_VERTICALS,
  getIndustryVertical,
} from "@/data/industry-verticals";
import RfpFinder from "@/components/rfp/RfpFinder";
import styles from "./page.module.css";

type Props = { params: Promise<{ slug: string }> };

const SLUG_ALIASES: Record<string, string> = {
  finance: "financial-services",
  fin: "financial-services",
  banking: "financial-services",
  healthcare: "healthcare-pharma",
  pharma: "healthcare-pharma",
  med: "healthcare-pharma",
  "real-estate": "real-estate",
  proptech: "real-estate",
  cre: "real-estate",
  energy: "energy-utilities",
  utilities: "energy-utilities",
  nrg: "energy-utilities",
  manufacturing: "manufacturing",
  mfg: "manufacturing",
  logistics: "logistics-supply-chain",
  supplychain: "logistics-supply-chain",
  log: "logistics-supply-chain",
  legal: "legal-compliance",
  compliance: "legal-compliance",
  leg: "legal-compliance",
  law: "legal-compliance",
  saas: "b2b-saas-tech",
  sas: "b2b-saas-tech",
  tech: "b2b-saas-tech",
  retail: "retail-ecommerce",
  ecommerce: "retail-ecommerce",
  rtl: "retail-ecommerce",
  education: "education-edtech",
  edtech: "education-edtech",
  edu: "education-edtech",
  rfp: "rfp-intelligence",
  "rfp-finder": "rfp-intelligence",
  procurement: "rfp-intelligence",
  proposals: "rfp-intelligence",
};

export function generateStaticParams() {
  const primarySlugs = INDUSTRY_VERTICALS.map((v) => ({ slug: v.slug }));
  const aliasSlugs = Object.keys(SLUG_ALIASES).map((alias) => ({
    slug: alias,
  }));
  return [...primarySlugs, ...aliasSlugs];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const canonicalSlug = SLUG_ALIASES[slug.toLowerCase()] || slug;
  const vertical = getIndustryVertical(canonicalSlug);
  if (!vertical) return { title: "Vertical Solution — AgintX" };

  return {
    title: `${vertical.name} solutions`,
    description: vertical.tagline,
  };
}

export default async function VerticalDetailPage({ params }: Props) {
  const { slug } = await params;
  const canonicalSlug = SLUG_ALIASES[slug.toLowerCase()] || slug;
  const vertical = getIndustryVertical(canonicalSlug);

  if (!vertical) notFound();

  const isHealthcare = vertical.slug === "healthcare-pharma";
  const isRfp = vertical.slug === "rfp-intelligence";

  return (
    <>
      <div className="container">
        <section className="page-intro">
          <Link className="section-eyebrow" href="/solutions">
            ← Industry solutions
          </Link>
          <h1 className="text-display">{vertical.name}</h1>
          <p>{vertical.tagline}</p>
          <div className={styles.buttons}>
            {isHealthcare && (
              <Link className="btn btn-primary" href="/solutions/healthcare">
                Try healthcare demos
              </Link>
            )}
            {isRfp && (
              <a className="btn btn-primary" href="#rfp-finder-interactive">
                Try RFP Finder
              </a>
            )}
            <Link
              className={`btn ${isHealthcare || isRfp ? "btn-secondary" : "btn-primary"}`}
              href={`/demo?vertical=${isRfp ? vertical.prefix : encodeURIComponent(vertical.name)}`}
            >
              Request a demo
            </Link>
          </div>
        </section>
        {isRfp && (
          <section id="rfp-finder-interactive">
            <h2 className="text-h2">RFP Finder</h2>
            <RfpFinder />
            <Link className="btn btn-secondary" href="/rfp-finder">
              Open standalone finder
            </Link>
          </section>
        )}
        <section className={styles.catalog}>
          <h2 className="text-h2">
            Explore {vertical.products.length} workflows
          </h2>
          {vertical.products.map((product) => (
            <details className={styles.item} key={product.number}>
              <summary>
                <span>{product.number}</span>
                {product.name}
              </summary>
              <p>{product.painPoint}</p>
              <p>
                <strong>How it works</strong>
                <br />
                {product.workflow}
              </p>
            </details>
          ))}
        </section>
        <section className={styles.example}>
          <h2 className="text-h2">Example configuration</h2>
          <pre className="code-wrap code-body">
            <code>{vertical.codeSnippet}</code>
          </pre>
          <div className={styles.buttons}>
            <Link
              className="btn btn-primary"
              href={`/demo?vertical=${isRfp ? vertical.prefix : encodeURIComponent(vertical.name)}`}
            >
              Request a demo
            </Link>
            <Link className="btn btn-secondary" href="/solutions">
              All industries
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
