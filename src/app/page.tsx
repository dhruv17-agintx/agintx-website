import Architecture from "@/components/Architecture";
import IndustryList from "@/components/IndustryList";
import Contact from "@/components/Contact";
import WorkflowDemo from "@/components/home/WorkflowDemo";
import Link from "next/link";
import Swarm from "@/components/home/Swarm";
import Integrations from "@/components/Integrations";
import Arrow from "@/components/Arrow";
import s from "./page.module.css";

export default function HomePage() {
  return (
    <>
      <section className={s.hero}>
        <div className={`container-wide ${s.stage}`}>
          <div className={s.copy}>
            <h1>
              AI agents that
              <br />
              work together<span>.</span>
            </h1>
            <p>
              Deploy a swarm of AI agents to work across the tools you already
              use. You decide what each agent can do and when it needs your
              approval.
            </p>
            <div className={s.actions}>
              <Link className="btn btn-primary btn-lg" href="/demo">
                Request a demo <Arrow />
              </Link>
              <a href="#workflow" className={s.watch}>
                <svg
                  width="23"
                  height="23"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                  <path d="M10 8v8l6.5-4z" fill="currentColor" />
                </svg>
                See how it works
              </a>
            </div>
          </div>
          <Swarm className={s.art} />
        </div>
      </section>
      <Integrations />
      <WorkflowDemo />
      <Architecture title="How to deploy a swarm" />
      <section className={`container-wide ${s.industries}`} id="verticals">
        <div className={s.heading}>
          <h2 className="section-title">What teams automate</h2>
          <Link href="/solutions" className="btn btn-text">
            Browse all industries <Arrow />
          </Link>
        </div>
        <IndustryList featured />
      </section>
      <Contact />
    </>
  );
}
