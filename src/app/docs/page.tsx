import Link from "next/link";
import type { Metadata } from "next";
import { CodeExample, Topics } from "./Examples";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Documentation",
  description:
    "AgintX developer documentation — quickstart guide, API overview, core concepts, and integration guides.",
};

const QUICKSTART = [
  {
    step: "1",
    title: "Install the SDK",
    code: `npm install @agintx/sdk`,
    lang: "bash",
  },
  {
    step: "2",
    title: "Initialize AgintX",
    code: `import { AgintX } from "@agintx/sdk";

const client = new AgintX({
  apiKey: process.env.AGINTX_API_KEY,
  workspace: "your-workspace-id",
});`,
    lang: "typescript",
  },
  {
    step: "3",
    title: "Deploy your first agent",
    code: `const agent = await client.agents.create({
  name: "research-agent",
  model: "gpt-4o",
  tools: ["web-search", "document-reader"],
  goal: "Summarize competitive landscape for {company}",
});

const result = await agent.run({ company: "Acme Corp" });
console.log(result.output);`,
    lang: "typescript",
  },
];

const DOC_SECTIONS = [
  {
    title: "Core concepts",
    badge: null,
    docs: [
      {
        title: "Agents",
        desc: "Each agent combines a goal, a model and a set of tools. Give it a single job with a clear output.",
      },
      {
        title: "Orchestration",
        desc: "A supervisor splits a request into tasks, assigns agents and combines their responses.",
      },
      {
        title: "Memory & Context",
        desc: "Use session memory for a single run. Store records across runs only when the next task needs them.",
      },
      {
        title: "Tool access",
        desc: "Agents use named tools to access external systems. Limit each tool to the actions its agent needs.",
      },
      {
        title: "Human review",
        desc: "Place a review step before an action such as sending a message or updating a record.",
      },
    ],
  },
  {
    title: "Guides",
    badge: null,
    docs: [
      {
        title: "Building your first agent",
        desc: "Start with one read-only tool and run the example above with a test input.",
      },
      {
        title: "Multi-agent workflows",
        desc: "Pass the output of one agent to the next, or run independent checks in parallel.",
      },
      {
        title: "Custom tool integration",
        desc: "Choose the endpoint, define the inputs and restrict which credentials the agent can use.",
      },
      {
        title: "Deploying to production",
        desc: "Run in the managed cloud, a VPC or your own data center.",
      },
      {
        title: "Testing & evaluation",
        desc: "Compare results against a set of known cases, including missing records and tool errors.",
      },
    ],
  },
  {
    title: "API overview",
    badge: "REST",
    docs: [
      { title: "Agents API", desc: "Create, update, run, and monitor agents" },
      {
        title: "Workflows API",
        desc: "Choose which agents run together and which run in sequence",
      },
      { title: "Tools API", desc: "Connect custom tools to your agents" },
      { title: "Memory API", desc: "Read and write agent memory" },
      {
        title: "Observability API",
        desc: "Review traces, logs and evaluation results",
      },
    ],
  },
  {
    title: "Security and compliance",
    badge: null,
    docs: [
      {
        title: "Authentication & RBAC",
        desc: "API keys, SSO, and team permissions",
      },
      { title: "Data residency", desc: "Region options and VPC deployment" },
      { title: "Audit logs", desc: "Export and interpret audit events" },
      {
        title: "Compliance certifications",
        desc: "SOC 2, HIPAA, GDPR details",
      },
    ],
  },
];

export default function DocsPage() {
  return (
    <div className={`container ${styles.page}`}>
      <nav className={styles.sidebar} aria-label="Documentation">
        <h2>Documentation</h2>
        <a href="#start">Quickstart</a>
        <a href="#topics">Topics and guides</a>
        <Link href="/docs#api">API overview</Link>
        <Link href="/#workflow">Interactive workflow</Link>
      </nav>
      <div id="start">
        <h1 className="text-display">Build with AgintX</h1>
        <p className="lead">
          Create an agent that searches the web and reads documents to research
          a company’s competitors. You’ll need your workspace ID and an API key.
        </p>
        <section className={styles.section}>
          <h2 className="text-h2">Quickstart</h2>
          {QUICKSTART.map((item) => (
            <div key={item.step}>
              <h3>
                {item.step}. {item.title}
              </h3>
              <CodeExample code={item.code} lang={item.lang} />
            </div>
          ))}
        </section>
        <section className={styles.section} id="topics">
          <h2 className="text-h2">Topics and guides</h2>
          <Topics sections={DOC_SECTIONS} />
        </section>
      </div>
    </div>
  );
}
