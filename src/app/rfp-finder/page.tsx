import Link from "next/link";
import RfpFinder from "@/components/rfp/RfpFinder";

export const metadata = {
  title: "RFP Finder demo",
  description:
    "Filter sample procurement opportunities, inspect bid requirements and try an agent-assisted proposal review.",
};

export default function RfpPage() {
  return (
    <div className="container">
      <section className="page-intro">
        <Link className="section-eyebrow" href="/solutions/rfp-intelligence">
          ← Procurement workflows
        </Link>
        <h1 className="text-display">RFP Finder</h1>
        <p>
          Find a bid that fits your team. Check what the buyer requires, then
          try drafting a response using sample data.
        </p>
      </section>
      <RfpFinder />
    </div>
  );
}
