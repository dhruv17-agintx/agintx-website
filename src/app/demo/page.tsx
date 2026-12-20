"use client";

import { useState, FormEvent, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { getHealthcareProduct } from "@/data/healthcare-products";
import styles from "./page.module.css";

const TEAM_SIZES = ["1–10", "11–50", "51–200", "201–1,000", "1,000+"];

const USE_CASES = [
  "Industry workflows",
  "Healthcare payments",
  "RFP review",
  "Operations automation",
  "Developer tooling",
  "Customer support agents",
  "Document processing",
  "Data analysis & reporting",
  "Other",
];

type FormState = {
  name: string;
  email: string;
  company: string;
  role: string;
  teamSize: string;
  useCase: string;
  message: string;
  honeypot: string;
};

const INITIAL: FormState = {
  name: "",
  email: "",
  company: "",
  role: "",
  teamSize: "",
  useCase: "",
  message: "",
  honeypot: "",
};

export default function DemoPage() {
  return (
    <Suspense>
      <DemoPageInner />
    </Suspense>
  );
}

function DemoPageInner() {
  const searchParams = useSearchParams();
  return (
    <RequestForm
      key={searchParams.toString()}
      product={searchParams.get("product")}
      vertical={searchParams.get("vertical")}
      plan={searchParams.get("plan")}
    />
  );
}

function RequestForm({
  product,
  vertical,
  plan,
}: {
  product: string | null;
  vertical: string | null;
  plan: string | null;
}) {
  const [form, setForm] = useState<FormState>(() => {
    const data = { ...INITIAL };
    if (vertical) {
      data.useCase =
        vertical === "rfp-agintx" ? "RFP review" : "Industry workflows";
      data.message =
        vertical === "rfp-agintx"
          ? "I’d like to see how AgintX reviews a bid."
          : `I’d like a demo of the workflows for ${vertical}.`;
    } else if (product) {
      data.useCase = "Healthcare payments";
      data.message = `I’d like a walkthrough of ${getHealthcareProduct(product)?.name ?? "the healthcare workflows"}.`;
    } else if (plan) {
      data.message = `I’d like to discuss the ${plan} plan.`;
    }
    return data;
  });
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error" | "preview"
  >("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const set =
    (k: keyof FormState) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >,
    ) =>
      setForm((prev) => ({ ...prev, [k]: e.target.value }));

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (form.honeypot || status === "loading") return; // spam gate
    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/demo-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error("Submission failed");
      setStatus((await res.json()).preview ? "preview" : "success");
    } catch {
      setStatus("error");
      setErrorMsg(
        "We couldn’t send your request. Try again or email contact@agintx.com.",
      );
    }
  };

  return (
    <>
      <section className={styles.page}>
        <div className="container">
          <div className={styles.inner}>
            {/* ── Left panel ── */}
            <div className={styles.left}>
              <h1 className="section-title">What takes up your team’s time?</h1>
              <p className="lead">
                Tell us how you handle it today. In your demo, we’ll show you
                which steps agents can take on and where your team would review
                their work.
              </p>
              <p className={styles.contact}>
                Prefer email?{" "}
                <a href="mailto:contact@agintx.com">contact@agintx.com</a>
              </p>
            </div>
            <div className={styles.right}>
              {status === "preview" ? (
                <div className={styles.success} role="status">
                  <h2 className="text-h2">Demo form preview</h2>
                  <p className="lead">
                    Your details passed validation. This preview doesn’t send
                    email.
                  </p>
                  <button
                    className="btn btn-secondary"
                    onClick={() => setStatus("idle")}
                  >
                    Back to form
                  </button>
                </div>
              ) : status === "success" ? (
                <div className={styles.success} role="status">
                  <div className={styles.successIcon}>
                    <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                      <circle
                        cx="20"
                        cy="20"
                        r="18"
                        stroke="#00D68F"
                        strokeWidth="1.5"
                      />
                      <path
                        d="M12 20l6 6 10-12"
                        stroke="#00D68F"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                  <h2 className="text-h2">Request received.</h2>
                  <p
                    className="text-body text-secondary"
                    style={{ marginTop: 12 }}
                  >
                    We’ll email <strong>{form.email}</strong> within one
                    business day to schedule your demo.
                  </p>
                  <p
                    className="text-body-sm text-muted"
                    style={{ marginTop: 16 }}
                  >
                    Questions in the meantime?{" "}
                    <a
                      href="mailto:contact@agintx.com"
                      style={{ color: "var(--cyan-500)" }}
                    >
                      contact@agintx.com
                    </a>
                  </p>
                </div>
              ) : (
                <form className={styles.form} onSubmit={handleSubmit}>
                  <h2 className="text-h3">Request a demo</h2>

                  {/* Honeypot */}
                  <input
                    type="text"
                    name="bot-field"
                    aria-hidden="true"
                    autoComplete="off"
                    tabIndex={-1}
                    style={{
                      position: "absolute",
                      opacity: 0,
                      height: 0,
                      pointerEvents: "none",
                    }}
                    value={form.honeypot}
                    onChange={set("honeypot")}
                  />

                  <div className={styles.formRow}>
                    <div className="form-group">
                      <label htmlFor="demo-name" className="form-label">
                        Full name *
                      </label>
                      <input
                        id="demo-name"
                        autoComplete="name"
                        type="text"
                        className="form-input"
                        placeholder="Jane Smith"
                        required
                        value={form.name}
                        onChange={set("name")}
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="demo-email" className="form-label">
                        Work email *
                      </label>
                      <input
                        id="demo-email"
                        autoComplete="email"
                        pattern=".+@.+[.].+"
                        type="email"
                        className="form-input"
                        placeholder="jane@company.com"
                        required
                        value={form.email}
                        onChange={set("email")}
                      />
                    </div>
                  </div>

                  <div className={styles.formRow}>
                    <div className="form-group">
                      <label htmlFor="demo-company" className="form-label">
                        Company *
                      </label>
                      <input
                        id="demo-company"
                        autoComplete="organization"
                        type="text"
                        className="form-input"
                        placeholder="Acme Corp"
                        required
                        value={form.company}
                        onChange={set("company")}
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="demo-role" className="form-label">
                        Your role
                      </label>
                      <input
                        id="demo-role"
                        autoComplete="organization-title"
                        type="text"
                        className="form-input"
                        placeholder="CTO, VP Engineering…"
                        value={form.role}
                        onChange={set("role")}
                      />
                    </div>
                  </div>

                  <div className={styles.formRow}>
                    <div className="form-group">
                      <label htmlFor="demo-team" className="form-label">
                        Team size
                      </label>
                      <select
                        id="demo-team"
                        className="form-select"
                        value={form.teamSize}
                        onChange={set("teamSize")}
                      >
                        <option value="">Select…</option>
                        {TEAM_SIZES.map((s) => (
                          <option key={s} value={s}>
                            {s} employees
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="form-group">
                      <label htmlFor="demo-usecase" className="form-label">
                        Primary use case
                      </label>
                      <select
                        id="demo-usecase"
                        className="form-select"
                        value={form.useCase}
                        onChange={set("useCase")}
                      >
                        <option value="">Select…</option>
                        {USE_CASES.map((u) => (
                          <option key={u} value={u}>
                            {u}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="demo-message" className="form-label">
                      What would you like to automate?
                    </label>
                    <textarea
                      id="demo-message"
                      className="form-textarea"
                      rows={3}
                      placeholder="For example, compare supplier invoices with warehouse records."
                      value={form.message}
                      onChange={set("message")}
                    />
                  </div>

                  {errorMsg && (
                    <div className={styles.error} role="alert">
                      {errorMsg}
                    </div>
                  )}

                  <button
                    type="submit"
                    className={`btn btn-primary btn-lg ${styles.submitBtn}`}
                    disabled={status === "loading"}
                    id="demo-form-submit"
                  >
                    {status === "loading" ? (
                      <>
                        <span className={styles.spinner} aria-hidden="true" />
                        Sending…
                      </>
                    ) : (
                      <>
                        Request a demo
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 16 16"
                          fill="none"
                        >
                          <path
                            d="M3 8h10M9 4l4 4-4 4"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                          />
                        </svg>
                      </>
                    )}
                  </button>

                  <p className={styles.formDisclaimer}>
                    Only fields marked * are required.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
