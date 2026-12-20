"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  getActiveRFPContracts,
  type ActiveRFPContract,
} from "@/data/rfp-contracts";
import s from "./RfpFinder.module.css";

const sample = getActiveRFPContracts().sort(
  (a, b) => b.accuracyScore - a.accuracyScore,
);
const industries = Array.from(
  new Set(sample.map((row) => row.industry)),
).sort();
const budgets = [
  "All budgets",
  "Under $5M",
  "$5M to under $20M",
  "$20M and up",
];
const actions = {
  gonogo: "Bid assessment",
  compliance: "Compliance matrix",
  executive: "Draft proposal",
};
type Action = keyof typeof actions;
type Review = { bid: ActiveRFPContract; action: Action };

function ReviewDialog({ bid, action, close }: Review & { close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    ref.current?.showModal();
    const timer = setTimeout(() => setReady(true), 550);
    return () => clearTimeout(timer);
  }, []);

  return (
    <dialog
      ref={ref}
      onClose={close}
      className={s.dialog}
      aria-labelledby="review-heading"
    >
      <div className={s.top}>
        <span>Sample review · {bid.solicitationNumber}</span>
        <button onClick={() => ref.current?.close()} aria-label="Close dialog">
          ×
        </button>
      </div>
      <h2 className="text-h2" id="review-heading">
        {actions[action]}
      </h2>
      <p>{bid.title}</p>
      {!ready ? (
        <p role="status">Checking the requirements…</p>
      ) : (
        <>
          <dl className={s.summary}>
            <div>
              <dt>Recommendation</dt>
              <dd>{bid.goNoGoRecommendation}</dd>
            </div>
            <div>
              <dt>Win estimate</dt>
              <dd>{bid.winProbability}%</dd>
            </div>
            <div>
              <dt>Est. margin</dt>
              <dd>{bid.estimatedMargin}%</dd>
            </div>
          </dl>
          {action === "gonogo" && (
            <p>
              The example supplier matches {bid.accuracyScore}% of the requested
              capabilities. Before committing to a bid, confirm that your team
              can document all {bid.mandatoryRequirements.length} requirements
              by {bid.deadline}. Start with {bid.mandatoryRequirements[0]}.
            </p>
          )}
          {action === "compliance" && (
            <>
              <h3 className="text-h3">Evidence checklist</h3>
              <p>Check each requirement once you have supporting evidence.</p>
              {bid.mandatoryRequirements.map((req) => (
                <label key={req} className={s.check}>
                  <input type="checkbox" />
                  {req}
                </label>
              ))}
            </>
          )}
          {action === "executive" && (
            <>
              <h3 className="text-h3">Executive summary</h3>
              <p>
                Our first priority for {bid.agency} is to meet the requirement
                for {bid.mandatoryRequirements[0]}. We’ll document how we meet
                each requirement and review any gaps with the program team
                before submitting the acceptance report.
              </p>
            </>
          )}
          <div className={s.actions}>
            <button
              className="btn btn-secondary"
              onClick={() => ref.current?.close()}
            >
              Close
            </button>
            <Link
              href="/demo?vertical=rfp-agintx"
              className="btn btn-primary"
              onClick={() => ref.current?.close()}
            >
              Request a demo
            </Link>
          </div>
        </>
      )}
    </dialog>
  );
}

const defaults = { query: "", industry: "", budget: 0, days: 0, match: 0 };

export default function RfpFinder() {
  const [filters, set] = useState(defaults);
  const [review, show] = useState<Review | null>(null);
  const { query, industry, budget, days, match } = filters;
  const results = sample.filter((bid) => {
    const band =
      bid.contractCeiling < 5e6 ? 1 : bid.contractCeiling < 20e6 ? 2 : 3;
    return (
      (!industry || bid.industry === industry) &&
      (!budget || budget === band) &&
      (!days || bid.daysRemaining <= days) &&
      bid.accuracyScore >= match &&
      [
        bid.title,
        bid.summary,
        bid.agency,
        bid.solicitationNumber,
        bid.naicsCode,
      ]
        .join(" ")
        .toLowerCase()
        .includes(query.toLowerCase().trim())
    );
  });

  return (
    <div className={s.finder}>
      <p className={s.note}>
        Demo data from October 27, 2026. Deadlines and estimates refer to this
        snapshot.
      </p>
      <div className={s.filters}>
        <label>
          Search opportunities
          <input
            className="form-input"
            id="rfp-search-input"
            type="search"
            placeholder="Keyword, agency, solicitation or NAICS code"
            value={query}
            onChange={(e) => set({ ...filters, query: e.target.value })}
          />
        </label>
        <label>
          Industry
          <select
            id="rfp-industry-select"
            className="form-select"
            value={industry}
            onChange={(e) => set({ ...filters, industry: e.target.value })}
          >
            <option value="">All industries</option>
            {industries.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </label>
        <label>
          Contract ceiling
          <select
            id="rfp-revenue-select"
            className="form-select"
            value={budget}
            onChange={(e) =>
              set({ ...filters, budget: Number(e.target.value) })
            }
          >
            {budgets.map((name, i) => (
              <option key={name} value={i}>
                {name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Deadline
          <select
            id="rfp-date-select"
            className="form-select"
            value={days}
            onChange={(e) => set({ ...filters, days: Number(e.target.value) })}
          >
            <option value={0}>Any date</option>
            {[14, 30, 60, 90].map((n) => (
              <option key={n} value={n}>
                Within {n} days
              </option>
            ))}
          </select>
        </label>
        <label>
          Capability match
          <select
            id="rfp-accuracy-filter"
            className="form-select"
            value={match}
            onChange={(e) => set({ ...filters, match: Number(e.target.value) })}
          >
            <option value={0}>All matches</option>
            {[90, 95, 98].map((n) => (
              <option key={n} value={n}>
                {n}% or higher
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className={s.top}>
        <span role="status">
          {results.length} of {sample.length} opportunities
        </span>
        <button className="btn btn-text" onClick={() => set(defaults)}>
          Reset filters
        </button>
      </div>
      {!results.length && <p>Try a broader date range or remove a filter.</p>}
      {results.map((bid) => (
        <article className={s.bid} key={bid.id} id={`contract-${bid.id}`}>
          <div className={s.top}>
            <span>
              {bid.solicitationNumber} · {bid.industry}
            </span>
            <strong>{bid.accuracyScore}% match</strong>
          </div>
          <h3 className="text-h2">{bid.title}</h3>
          <p>{bid.agency}</p>
          <dl className={s.summary}>
            <div>
              <dt>Contract ceiling</dt>
              <dd>{bid.formattedCeiling}</dd>
            </div>
            <div>
              <dt>Deadline</dt>
              <dd>{bid.deadline}</dd>
            </div>
            <div>
              <dt>Set-aside</dt>
              <dd>{bid.setAside}</dd>
            </div>
          </dl>
          <details>
            <summary>Scope and requirements</summary>
            <p>{bid.summary}</p>
            <p>NAICS {bid.naicsCode}</p>
            <ul>
              {bid.mandatoryRequirements.map((req) => (
                <li key={req}>{req}</li>
              ))}
            </ul>
          </details>
          <div className={s.actions}>
            {(Object.keys(actions) as Action[]).map((action) => (
              <button
                key={action}
                id={`btn-${action}-${bid.id}`}
                className={`btn btn-sm ${action === "gonogo" ? "btn-primary" : "btn-secondary"}`}
                onClick={() => show({ bid, action })}
              >
                {actions[action]}
              </button>
            ))}
          </div>
        </article>
      ))}
      {review && <ReviewDialog {...review} close={() => show(null)} />}
    </div>
  );
}
