import Link from "next/link";
import IndustryList from "@/components/IndustryList";
import Contact from "@/components/Contact";
import { INDUSTRY_VERTICALS } from "@/data/industry-verticals";
import s from "./page.module.css";

export const metadata = {
  title: "Industry solutions",
  description:
    "Explore agent workflows for procurement, healthcare, financial services and more.",
};

export default function Solutions() {
  return (
    <>
      <div className="container-wide">
        <section className="page-intro">
          <h1 className="text-display">Agent workflows by industry</h1>
          <p>
            Browse examples across {INDUSTRY_VERTICALS.length} industries. To
            try one yourself, review a bid or check insurance coverage with
            sample data.
          </p>
          <div className={s.actions}>
            <Link href="/rfp-finder" className="btn btn-primary">
              Try RFP Finder
            </Link>
            <Link href="/solutions/healthcare" className="btn btn-secondary">
              Healthcare demos
            </Link>
          </div>
        </section>
        <div className={s.catalog}>
          <IndustryList />
        </div>
      </div>
      <Contact />
    </>
  );
}
