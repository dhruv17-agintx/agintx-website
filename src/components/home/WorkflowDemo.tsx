"use client";

import { useEffect, useState } from "react";
import Arrow from "../Arrow";
import s from "./WorkflowDemo.module.css";

const examples = [
  {
    name: "RFP review",
    goal: "Did we miss anything in this bid?",
    roles: ["Intake", "Requirements", "Evidence", "Proposal lead"],
    notes: [
      "Read the 248-page request for proposals and sent the bid and attachments to two agents.",
      "The buyer lists 47 requirements, including proof of current insurance.",
      "Matched 46 requirements to supporting files. The insurance certificate expired last month.",
    ],
    review:
      "The bid meets 46 of 47 requirements. The insurance certificate expired last month. Ask the bid owner for a new one?",
    action: "Request certificate",
    result:
      "The bid owner received the request. The proposal stays on hold until the new certificate arrives.",
  },
  {
    name: "Invoice matching",
    goal: "Match a supplier invoice to our order and delivery records.",
    roles: ["Intake", "Purchasing", "Receiving", "Finance lead"],
    notes: [
      "Read invoice INV-1042 for 120 units at $50 each. Sent the order number to both agents.",
      "Purchase order PO-408 lists 120 units at $50. The unit price matches the invoice.",
      "The warehouse recorded 112 units. Eight units worth $400 are still outstanding.",
    ],
    review:
      "The supplier billed $6,000 for 120 units. We received 112, worth $5,600. Ask for a corrected invoice?",
    action: "Request correction",
    result:
      "The supplier received the correction request. Payment stays on hold for invoice INV-1042.",
  },
  {
    name: "Customer support",
    goal: "Investigate a failed import and draft a reply to the customer.",
    roles: ["Triage", "Diagnostics", "Account data", "Support lead"],
    notes: [
      "Identified the affected workspace and import job from support ticket #381.",
      "Found 12 rows with invalid dates. The other 988 rows imported successfully.",
      "Checked the account settings. The workspace expects dates in YYYY-MM-DD format.",
    ],
    review:
      "Send this reply? “We imported 988 rows. Please update the 12 flagged dates to YYYY-MM-DD and retry those rows.”",
    action: "Approve reply",
    result:
      "The customer received your reply and the list of 12 rows to correct. Ticket #381 is awaiting a response.",
  },
];

const symbols = [
  "M6 3h8l4 4v14H6z M14 3v5h4 M9 12h6m-6 4h4",
  "M3 6h3m4 0h11M3 12h3m4 0h11M3 18h3m4 0h11",
  "M16 16l5 5 M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Z",
  "M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z M4 21v-1a8 6 0 0 1 16 0v1",
];

type Phase = "intake" | "parallel" | "review" | "approved" | "held";
function Run({
  example,
  started,
}: {
  started: boolean;
  example: (typeof examples)[number];
}) {
  const [phase, setPhase] = useState<Phase>("intake");
  const [detail, setDetail] = useState<number | null>(null);
  const running = phase === "intake" || phase === "parallel";
  const finished = phase === "approved" || phase === "held";
  const active =
    phase === "intake" ? 0 : phase === "parallel" ? 1 : finished ? 3 : 2;
  useEffect(() => {
    if (!running || !started) return;
    const timer = setTimeout(
      () => setPhase(phase === "intake" ? "parallel" : "review"),
      matchMedia("(prefers-reduced-motion: reduce)").matches
        ? 0
        : phase === "intake"
          ? 1100
          : 1800,
    );
    return () => clearTimeout(timer);
  }, [phase, running, started]);

  return (
    <div className={s.console}>
      <div className={s.toolbar}>
        <h3>{example.goal}</h3>
        <button
          disabled={running}
          onClick={() => {
            setDetail(null);
            setPhase("intake");
          }}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 20 20"
            stroke="currentColor"
            strokeWidth="1.6"
            fill="none"
            aria-hidden="true"
          >
            <path d="M3 3v5h5 M3 8a7 7 0 1 1 0 5" />
          </svg>
          {running ? "Running" : "Run again"}
        </button>
      </div>
      <div className={s.map}>
        <svg
          className={s.paths}
          viewBox="0 0 800 200"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
        >
          {[
            "M120 100H205Q225 100 225 80V70Q225 50 245 50H400 M205 100Q225 100 225 120V130Q225 150 245 150H400",
            "M400 50H555Q575 50 575 70V80Q575 100 595 100H680 M400 150H555Q575 150 575 130V120Q575 100 595 100",
          ].map((d, i) => (
            <g key={i}>
              <path d={d} stroke={active > i ? "#81a5f9" : "#c2cede"} />
              {active === i && (
                <path
                  d={d}
                  className={s.travel}
                  stroke="#1958fa"
                  strokeWidth="2"
                />
              )}
            </g>
          ))}
        </svg>
        {example.roles.map((role, i) => {
          const rank = [0, 1, 1, 2][i];
          const state =
            active > rank ? "done" : active === rank ? "active" : "queued";
          return (
            <button
              key={role}
              className={s.node}
              data-state={state}
              disabled={state === "queued" || (state === "active" && running)}
              onClick={() => setDetail(i === 3 || i === detail ? null : i)}
              aria-pressed={
                i === detail || (i === 3 && detail === null && !running)
              }
            >
              <svg
                width="21"
                height="21"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d={symbols[i]} />
              </svg>
              <span>
                {role}
                <small>{i === 3 ? "Human review" : "Agent"}</small>
              </span>
              <i aria-label={state}>
                {state === "done" && (
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="m3 8 3 3 7-7" />
                  </svg>
                )}
              </i>
            </button>
          );
        })}
      </div>
      <div className={s.output}>
        <div role="status" key={phase + String(detail)}>
          <strong>
            {detail !== null
              ? example.roles[detail] + " agent"
              : running
                ? "Working on your request"
                : finished
                  ? phase === "held"
                    ? "On hold"
                    : "Approved"
                  : "Your decision"}
          </strong>
          <p>
            {detail !== null
              ? example.notes[detail]
              : running
                ? phase === "intake"
                  ? "Reading the request and assigning tasks…"
                  : "Two agents are checking the records in parallel…"
                : phase === "held"
                  ? "You’ve paused this run. The agents will wait for your review."
                  : finished
                    ? example.result
                    : example.review}
          </p>
        </div>
        <div className={s.controls}>
          {detail !== null ? (
            <button
              className="btn btn-secondary btn-sm"
              onClick={() => setDetail(null)}
            >
              Back to run
            </button>
          ) : phase === "review" ? (
            <>
              <button
                className="btn btn-secondary btn-sm"
                onClick={() => setPhase("held")}
              >
                Hold
              </button>
              <button
                className="btn btn-primary btn-sm"
                onClick={() => setPhase("approved")}
              >
                {example.action} <Arrow size={16} />
              </button>
            </>
          ) : phase === "held" ? (
            <button
              className="btn btn-secondary btn-sm"
              onClick={() => setPhase("review")}
            >
              Resume review
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export default function WorkflowDemo() {
  const [index, setIndex] = useState(0);
  const [started, setStarted] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    observer.observe(document.getElementById("workflow")!);
    return () => observer.disconnect();
  }, []);
  return (
    <section className={s.section} id="workflow">
      <div className="container-wide">
        <div className={s.head}>
          <h2 className="section-title">See a swarm at work.</h2>
          <div className={s.tabs} role="group" aria-label="Choose a workflow">
            {examples.map((item, i) => (
              <button
                key={item.name}
                aria-pressed={i === index}
                onClick={() => setIndex(i)}
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>
        <Run example={examples[index]} key={index} started={started} />
        <p className={s.caption}>
          Interactive demo with sample data. Select an agent to inspect its
          work. No messages leave this page.
        </p>
      </div>
    </section>
  );
}
