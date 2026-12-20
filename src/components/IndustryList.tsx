import Link from "next/link";
import { INDUSTRY_VERTICALS } from "@/data/industry-verticals";
import Arrow from "./Arrow";
import s from "./IndustryList.module.css";

const tasks: Record<string, string> = {
  "financial-services": "Investigate flagged transactions and prepare reports for compliance teams.",
  "healthcare-pharma": "Check coverage, reconcile claims and trace the source of denials.",
  "real-estate": "Review zoning rules and compare commercial property records.",
  "energy-utilities": "Use grid telemetry to flag equipment that needs maintenance.",
  manufacturing: "Identify defects and pinpoint bottlenecks on production lines.",
  "logistics-supply-chain": "Compare freight routes and flag shipments at risk of delay.",
  "legal-compliance": "Compare contract clauses against company policy and draft redlines.",
  "b2b-saas-tech": "Map customer data to a new workspace and catch migration errors.",
  "retail-ecommerce": "Keep stock levels and prices in sync across storefronts.",
  "education-edtech": "Verify credentials and assemble records for accreditation.",
  "rfp-intelligence": "Find opportunities, check bid requirements and draft a response.",
};

export default function IndustryList({ featured = false }: { featured?: boolean }) {
  const selected = [
    "rfp-intelligence",
    "healthcare-pharma",
    "financial-services",
    "logistics-supply-chain",
  ];
  const items = featured
    ? selected.map((slug) => INDUSTRY_VERTICALS.find((item) => item.slug === slug)!)
    : INDUSTRY_VERTICALS;
  return (
    <ul className={s.list}>
      {items.map((item) => (
        <li key={item.slug}>
          <Link id={`card-${item.prefix}`} href={`/solutions/${item.slug}`}>
            <span>{item.name}</span>
            <p>{tasks[item.slug]}</p>
            <Arrow size={24} />
          </Link>
        </li>
      ))}
    </ul>
  );
}
