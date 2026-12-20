import s from "./Integrations.module.css";

// Integration marks from github.com/gilbarbara/logos, shown in monochrome.
const tools = [
  ["slack", "Slack", 98],
  ["salesforce", "Salesforce", 75],
  ["github", "GitHub", 81],
  ["snowflake", "Snowflake", 124],
  ["hubspot", "HubSpot", 97],
  ["jira", "Jira", 27],
] as const;

export default function Integrations() {
  return (
    <div className={s.band} id="integrations">
      <div className={`container-wide ${s.inner}`}>
        <p>
          Connects with
          <br /> your tools
        </p>
        <ul>
          {tools.map(([key, name, width]) => (
            <li key={key} aria-label={name}>
              {key === "github" && (
                <i style={{ maskImage: "url(/integrations/github-icon.svg)", width: 26 }} />
              )}
              {key === "salesforce" ? (
                <i
                  style={{
                    background: "url(/integrations/salesforce.svg) center / contain no-repeat",
                    width,
                  }}
                />
              ) : (
                <i style={{ maskImage: `url(/integrations/${key}.svg)`, width }} />
              )}
              {key === "jira" && <b>Jira</b>}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
