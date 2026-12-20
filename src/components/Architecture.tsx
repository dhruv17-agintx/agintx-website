"use client";

import { useState } from "react";
import s from "./Architecture.module.css";

const layers = [
  [
    "Define the job",
    "Start with a prompt like “Check each invoice against the purchase order and delivery receipt. Ask me before paying if anything doesn’t match.” AgintX breaks the job into tasks.",
  ],
  [
    "Connect tools and models",
    "Choose a model for each task. For the invoice check, one agent needs access to purchasing records and another needs the warehouse receipts.",
  ],
  [
    "Coordinate the agents",
    "Both checks can run at once. A supervisor agent compares the results, retries any failed steps and sends you the differences.",
  ],
  [
    "Choose where to deploy",
    "Use the managed cloud, your private cloud or your own servers. Try a few sample invoices before connecting your live records.",
  ],
  [
    "Trace every decision",
    "If a payment stalls, open the run to see which records each agent checked, what it found and whose approval it needs.",
  ],
];

function Stack({ active }: { active: number }) {
  return (
    <svg viewBox="0 0 530 500" aria-hidden="true" className={s.stack}>
      <defs>
        <pattern id="mesh" patternUnits="userSpaceOnUse" width="32" height="16">
          <path
            d="M0 8 16 0 32 8 16 16Z"
            stroke="#4e8cff"
            strokeWidth=".55"
            fill="none"
          />
        </pattern>
        <linearGradient id="plate" x2="0" y2="1">
          <stop stopColor="#85c5ff" />
          <stop offset="1" stopColor="#1d59f8" />
        </linearGradient>
      </defs>
      <path
        d="M65 120V383M465 120V383M265 12V490"
        stroke="#78a1db"
        strokeDasharray="3 5"
      />
      {layers.map((_, i) => {
        const selected = active === 4 - i;
        return (
          <g key={i} transform={`translate(265,${380 - i * 65})`}>
            <g className={s.plate} data-active={selected}>
              <path
                d="M-200 0V8L0 108 200 8V0Z"
                stroke={selected ? "#0d50ce" : "#6899ed"}
                fill={selected ? "#0d50ce" : "#e2edff"}
              />
              <path
                d="M-200 0 0 -100 200 0 0 100Z"
                fill={selected ? "url(#plate)" : "#f3f8ff"}
                stroke={selected ? "#145dfa" : "#6497f0"}
                fillOpacity={selected ? 1 : 0.84}
              />
              <path
                d="M-200 0 0 -100 200 0 0 100Z"
                fill="url(#mesh)"
                opacity=".6"
              />
              <g fill={selected ? "white" : "#8ebaff"}>
                {[-96, 0, 96].map((x) => (
                  <path
                    key={x}
                    transform={`translate(${x},0)`}
                    d="M-32 0 0 -16 32 0 0 16Z"
                  />
                ))}
              </g>
            </g>
          </g>
        );
      })}
    </svg>
  );
}
export default function Architecture({ title }: { title: string }) {
  const [active, setActive] = useState(0);
  return (
    <section className={`container-wide ${s.layout}`} id="orchestration">
      <Stack active={active} />
      <div>
        <h2 className="section-title">{title}</h2>
        {layers.map(([label, desc], i) => (
          <div className={s.row} key={label}>
            <h3>
              <button
                onClick={() => setActive(i)}
                aria-expanded={active === i}
                aria-disabled={active === i}
                aria-controls={`layer-${i}`}
              >
                <small aria-hidden="true">0{i + 1}</small>
                {label}
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                >
                  <path d="M2 9H16" />
                  <path d="M9 2V16" />
                </svg>
              </button>
            </h3>
            <div
              className={s.desc}
              aria-hidden={active !== i}
              id={`layer-${i}`}
            >
              <p>{desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
