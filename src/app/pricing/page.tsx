import { Fragment } from "react";
import Contact from "@/components/Contact";
import type { Metadata } from "next";
import Link from "next/link";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "AgintX pricing — Starter, Growth, and Enterprise tiers. Transparent feature comparison and a full FAQ.",
};

const TIERS = [
  {
    id: "starter",
    name: "Starter",
    price: "$499",
    period: "/mo",
    desc: "Run individual agents on a few recurring tasks.",
    cta: "Request a demo",
    ctaHref: "/demo?plan=Starter",
    highlight: false,
    features: [
      "Up to 5 agents",
      "10,000 agent runs / mo",
      "3 tool integrations",
      "7-day trace retention",
      "Email support",
      "99.9% uptime SLA",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    price: "$1,999",
    period: "/mo",
    desc: "Run agents together and add approval steps for your team.",
    cta: "Request a demo",
    ctaHref: "/demo?plan=Growth",
    highlight: true,

    features: [
      "Up to 50 agents",
      "100,000 agent runs / mo",
      "Unlimited tool integrations",
      "30-day trace retention",
      "Human approvals",
      "Priority support (4h SLA)",
      "SSO / SAML",
      "99.95% uptime SLA",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: "Custom",
    period: "",
    desc: "Run AgintX on your own infrastructure with dedicated support.",
    cta: "Talk to sales",
    ctaHref: "/demo?plan=Enterprise",
    highlight: false,
    features: [
      "Unlimited agents",
      "Unlimited agent runs",
      "Custom tool integrations",
      "Unlimited trace retention",
      "Human approvals",
      "Dedicated support + CSM",
      "VPC / on-prem deployment",
      "SOC 2 + HIPAA + GDPR",
      "Custom SLA (up to 99.99%)",
      "Audit log exports",
    ],
  },
];

type Check = string | boolean | null;

const COMPARE_FEATURES: {
  category: string;
  rows: { label: string; starter: Check; growth: Check; enterprise: Check }[];
}[] = [
  {
    category: "Platform",
    rows: [
      {
        label: "Agent count",
        starter: "5",
        growth: "50",
        enterprise: "Unlimited",
      },
      {
        label: "Agent runs / month",
        starter: "10,000",
        growth: "100,000",
        enterprise: "Unlimited",
      },
      {
        label: "Tool integrations",
        starter: "3",
        growth: "Unlimited",
        enterprise: "Unlimited",
      },
      {
        label: "Multi-agent topology",
        starter: false,
        growth: true,
        enterprise: true,
      },
      {
        label: "Custom models",
        starter: false,
        growth: true,
        enterprise: true,
      },
      {
        label: "VPC / on-prem",
        starter: false,
        growth: false,
        enterprise: true,
      },
    ],
  },
  {
    category: "Observability",
    rows: [
      {
        label: "Trace retention",
        starter: "7 days",
        growth: "30 days",
        enterprise: "Unlimited",
      },
      {
        label: "Evaluation metrics",
        starter: true,
        growth: true,
        enterprise: true,
      },
      {
        label: "Real-time dashboards",
        starter: false,
        growth: true,
        enterprise: true,
      },
      {
        label: "Alerts & webhooks",
        starter: false,
        growth: true,
        enterprise: true,
      },
    ],
  },
  {
    category: "Security & Compliance",
    rows: [
      { label: "SOC 2 Type II", starter: true, growth: true, enterprise: true },
      { label: "SSO / SAML", starter: false, growth: true, enterprise: true },
      { label: "HIPAA", starter: false, growth: false, enterprise: true },
      { label: "GDPR", starter: true, growth: true, enterprise: true },
      {
        label: "Audit log exports",
        starter: false,
        growth: false,
        enterprise: true,
      },
      {
        label: "MFA enforcement",
        starter: true,
        growth: true,
        enterprise: true,
      },
    ],
  },
  {
    category: "Support",
    rows: [
      {
        label: "Support channel",
        starter: "Email",
        growth: "Priority (4h)",
        enterprise: "Dedicated CSM",
      },
      {
        label: "Onboarding",
        starter: "Self-serve",
        growth: "Guided",
        enterprise: "Dedicated onboarding",
      },
      {
        label: "SLA",
        starter: "99.9%",
        growth: "99.95%",
        enterprise: "Up to 99.99%",
      },
    ],
  },
];

const FAQ = [
  {
    q: "Is there a free trial?",
    a: "Yes. You can try any plan with all its features for 14 days without a credit card.",
  },
  {
    q: "What counts as an agent run?",
    a: "Each time an agent takes a task, it counts as one run. If that agent calls two others once each, the workflow uses three runs.",
  },
  {
    q: "Can I change plans later?",
    a: "You can upgrade or downgrade at any time. Upgrades take effect immediately. Downgrades apply at the next billing cycle.",
  },
  {
    q: "What happens if I exceed my run limit?",
    a: "We’ll let you know when you’ve used 80% of your monthly runs. At the limit, agents pause unless you’ve enabled extra runs at $0.02 each.",
  },
  {
    q: "Is annual billing available?",
    a: "Pay yearly to save 20% on Starter or Growth. Contact sales for annual Enterprise pricing.",
  },
  {
    q: "Can Enterprise plans be deployed on our own infrastructure?",
    a: "Yes. We’ll work with your infrastructure and security teams to deploy AgintX in a private cloud, on your own servers or in an air-gapped environment.",
  },
];

function CheckIcon({ value }: { value: Check }) {
  if (value === true) {
    return (
      <svg
        width="18"
        height="18"
        viewBox="0 0 18 18"
        fill="none"
        aria-label="Included"
      >
        <circle cx="9" cy="9" r="8" fill="rgba(0,214,143,0.12)" />
        <path
          d="M5.5 9l2.5 2.5 4-4.5"
          stroke="#107552"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (value === false) {
    return (
      <svg
        width="18"
        height="18"
        viewBox="0 0 18 18"
        fill="none"
        aria-label="Not included"
      >
        <circle cx="9" cy="9" r="8" fill="rgba(255,255,255,0.03)" />
        <path
          d="M6.5 9h5"
          stroke="#64748b"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  return <span className={styles.compareText}>{value}</span>;
}

export default function PricingPage() {
  return (
    <>
      <div className="container-wide">
        <section className="page-intro">
          <h1 className="text-display">Plans and pricing</h1>
          <p>
            Choose a plan based on how many agents you need and how often
            they’ll run. Every plan includes a 14-day free trial.
          </p>
        </section>
        <section className={styles.plans}>
          {TIERS.map((tier) => (
            <div
              key={tier.id}
              className={`${styles.tierCard} ${tier.highlight ? styles.tierHighlight : ""}`}
              id={`tier-${tier.id}`}
            >
              <div className={styles.tierHeader}>
                <h2 className={styles.tierName}>{tier.name}</h2>
                <div className={styles.tierPrice}>
                  <span className={styles.tierPriceAmount}>{tier.price}</span>
                  {tier.period && (
                    <span className={styles.tierPricePeriod}>
                      {tier.period}
                    </span>
                  )}
                </div>
                <p className={styles.tierDesc}>{tier.desc}</p>
              </div>

              <Link
                href={tier.ctaHref}
                className={`btn btn-lg ${tier.highlight ? "btn-primary" : "btn-secondary"} ${styles.tierCta}`}
                id={`tier-cta-${tier.id}`}
              >
                {tier.cta}
              </Link>

              <ul className={styles.tierFeatures}>
                {tier.features.map((f) => (
                  <li key={f} className={styles.tierFeatureItem}>
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      aria-hidden="true"
                    >
                      <circle cx="8" cy="8" r="7" fill="rgba(0,214,143,0.1)" />
                      <path
                        d="M4.5 8l2.5 2.5 4-4.5"
                        stroke="#107552"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>
        <section className={styles.compare}>
          <h2 className="text-h2" style={{ marginBottom: 40 }}>
            Full feature comparison
          </h2>
          <div
            className={styles.tableWrap}
            tabIndex={0}
            role="region"
            aria-label="Compare plans"
          >
            <table className={styles.table}>
              <thead>
                <tr>
                  <th className={styles.thFeature} scope="col">
                    Feature
                  </th>
                  <th className={styles.th} scope="col">
                    Starter
                  </th>
                  <th
                    className={`${styles.th} ${styles.thHighlight}`}
                    scope="col"
                  >
                    Growth
                  </th>
                  <th className={styles.th} scope="col">
                    Enterprise
                  </th>
                </tr>
              </thead>
              <tbody>
                {COMPARE_FEATURES.map((group) => (
                  <Fragment key={group.category}>
                    <tr
                      key={`group-${group.category}`}
                      className={styles.groupRow}
                    >
                      <td colSpan={4} className={styles.groupLabel}>
                        {group.category}
                      </td>
                    </tr>
                    {group.rows.map((row) => (
                      <tr key={row.label} className={styles.dataRow}>
                        <td className={styles.tdFeature}>{row.label}</td>
                        <td className={styles.td}>
                          <CheckIcon value={row.starter} />
                        </td>
                        <td className={`${styles.td} ${styles.tdHighlight}`}>
                          <CheckIcon value={row.growth} />
                        </td>
                        <td className={styles.td}>
                          <CheckIcon value={row.enterprise} />
                        </td>
                      </tr>
                    ))}
                  </Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        <section className={styles.faq}>
          <h2 className="text-h2">Frequently asked questions</h2>
          <div>
            {FAQ.map(({ q, a }) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
      <Contact />
    </>
  );
}
