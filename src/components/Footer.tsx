import Link from "next/link";
import AgintXLogo from "./AgintXLogo";
import s from "./Footer.module.css";

const groups = {
  Platform: [
    ["Overview", "/platform"],
    ["Integrations", "/platform#integrations"],
    ["Security", "/platform#security"],
    ["Pricing", "/pricing"],
  ],
  Solutions: [
    ["All industries", "/solutions"],
    ["RFP Finder", "/rfp-finder"],
    ["Healthcare demos", "/solutions/healthcare"],
    ["Interactive workflow", "/#workflow"],
  ],
  Resources: [
    ["Documentation", "/docs"],
    ["API overview", "/docs#api"],
    ["Request a demo", "/demo"],
    ["Contact", "mailto:contact@agintx.com"],
  ],
};
export default function Footer() {
  return (
    <footer className={s.footer}>
      <div className={`container-wide ${s.grid}`}>
        <div>
          <Link href="/">
            <AgintXLogo />
          </Link>
          <p>© 2026 AgintX, Inc.</p>
        </div>
        {Object.entries(groups).map(([title, items]) => (
          <div key={title}>
            <h2>{title}</h2>
            {items.map(([label, href]) => (
              <Link key={href} href={href}>
                {label}
              </Link>
            ))}
          </div>
        ))}
      </div>
    </footer>
  );
}
