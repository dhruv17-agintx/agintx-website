import Link from "next/link";
import Architecture from "@/components/Architecture";
import Contact from "@/components/Contact";
import Integrations from "@/components/Integrations";
import Swarm from "@/components/home/Swarm";
import Arrow from "@/components/Arrow";
import s from "./page.module.css";

export const metadata = {
  title: "Platform",
  description:
    "Coordinate AI agents, connect your business systems, set approval rules and review execution traces.",
};

const controls = [
  [
    "Model routing",
    "Use a smaller model to read invoice totals and a more capable one to investigate discrepancies. You can set limits on cost and response time.",
  ],
  [
    "Tool access",
    "Connect a tool through a built-in integration, REST or GraphQL. You can let one agent read orders and give another permission to update them.",
  ],
  [
    "Shared context",
    "Agents can share a purchase order number for one run. You choose what they can remember the next time they work together.",
  ],
  [
    "Human approval",
    "Set a rule to pause payment when an invoice exceeds the agreed price. A reviewer can check the original order before deciding what to do.",
  ],
  [
    "Audit history",
    "See which model an agent used, what data it read and who approved the result. Export that record for an audit.",
  ],
  [
    "Deployment options",
    "We can host AgintX for you. If you need to run it in your own cloud or on-site, our engineers can help plan the deployment.",
  ],
];

export default function Platform() {
  return (
    <>
      <section className={`page-intro ${s.intro}`}>
        <div className={`container-wide ${s.stage}`}>
          <div className={s.copy}>
            <h1 className="text-display">One place to run your agents.</h1>
            <p>
              When an invoice comes in, one agent can check the purchase order
              while another checks what arrived. If the numbers don’t match,
              AgintX flags the difference for your team.
            </p>
            <Link href="/#workflow" className="btn btn-primary btn-lg">
              Try a workflow <Arrow />
            </Link>
          </div>
          <Swarm className={s.art} />
        </div>
      </section>
      <Integrations />
      <Architecture title="From an idea to a prompt to a swarm." />
      <section id="security" className={s.security}>
        <div className={`container-wide ${s.split}`}>
          <div>
            <h2 className="section-title">
              What your agents can access and do
            </h2>
            <Link className="btn btn-text" href="/docs">
              Read the docs <Arrow />
            </Link>
          </div>
          <dl>
            {controls.map(([name, description]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <Contact />
    </>
  );
}
