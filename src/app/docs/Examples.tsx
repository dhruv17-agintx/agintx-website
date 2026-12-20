"use client";
import { useEffect, useState } from "react";
import s from "./page.module.css";

export function CodeExample({ code, lang }: { code: string; lang: string }) {
  const [label, setLabel] = useState("Copy");
  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setLabel("Copied");
    } catch {
      setLabel("Select code to copy");
    }
    setTimeout(() => setLabel("Copy"), 1800);
  }
  return (
    <div className={s.code}>
      <div>
        {lang}
        <button onClick={copy} aria-live="polite">
          {label}
        </button>
      </div>
      <pre className="code-body">
        <code>{code}</code>
      </pre>
    </div>
  );
}

type Topic = { title: string; docs: { title: string; desc: string }[] };
export function Topics({ sections }: { sections: Topic[] }) {
  const [query, setQuery] = useState("");
  useEffect(() => {
    function resetSearch() {
      if (location.hash === "#api") setQuery("");
    }
    window.addEventListener("hashchange", resetSearch);
    return () => window.removeEventListener("hashchange", resetSearch);
  }, []);
  const filtered = sections.map((section) => ({
    ...section,
    docs: section.docs.filter((item) =>
      [item.title, item.desc, section.title]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
    ),
  }));
  return (
    <>
      <label className={s.field}>
        Filter topics
        <input
          className="form-input"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by name or keyword"
        />
      </label>
      {filtered.every((section) => !section.docs.length) && (
        <p className="lead">
          No matching topics.{" "}
          <button className="btn btn-text" onClick={() => setQuery("")}>
            Clear search
          </button>
        </p>
      )}
      {filtered.map((section, i) => (
        <section
          key={section.title}
          className={s.section}
          id={["concepts", "guides", "api", "security"][i]}
        >
          {section.docs.length > 0 && (
            <>
              <h2 className="text-h2">{section.title}</h2>
              <dl>
                {section.docs.map((item) => (
                  <div key={item.title} className={s.term}>
                    <dt>{item.title}</dt>
                    <dd>{item.desc}</dd>
                  </div>
                ))}
              </dl>
            </>
          )}
        </section>
      ))}
    </>
  );
}
