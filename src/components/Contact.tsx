import Link from "next/link";
import Arrow from "./Arrow";
import s from "./Contact.module.css";

export default function Contact() {
  return (
    <section className={s.band}>
      <div className={`container-wide ${s.layout}`}>
        <h2 className="section-title">What would you automate?</h2>
        <p>Tell us where your team spends the most time. We’ll use that example in your demo.</p>
        <Link className="btn btn-lg btn-primary" href="/demo">
          Request a demo <Arrow />
        </Link>
        <svg
          className={s.drawing}
          viewBox="0 0 480 360"
          fill="none"
          stroke="currentColor"
          aria-hidden="true"
        >
          {Array.from({ length: 34 }, (_, i) => (
            <path
              key={i}
              d={`M${i * 10},400 C ${180 + i * 10},250 ${20 + i * 10},180 ${210 + i * 10},-30`}
            />
          ))}
        </svg>
      </div>
    </section>
  );
}
