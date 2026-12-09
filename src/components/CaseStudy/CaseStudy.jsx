import AuditDemo from "../AuditDemo/AuditDemo.jsx";
import "./CaseStudy.scss";

export default function CaseStudy({ study, index }) {
  const { id, color = "gold", tags = [], kicker, title, summary, result, meta, links, note, hero, gallery = [], sections, demo } = study;

  return (
    <article className={`case case--${color}`} id={`case-${id}`} aria-labelledby={`case-${id}-title`}>
      <div className="container">
        <header className="case__header">
          <p className="case__kicker">
            <span className="case__number">{String(index).padStart(2, "0")}</span>
            {kicker}
          </p>
          <h3 className="case__title" id={`case-${id}-title`}>{title}</h3>
          <p className="case__summary">{summary}</p>
          {result && (
            <p className="case__result">
              <strong>Result</strong> {result}
            </p>
          )}
          {tags.length > 0 && (
            <ul className="case__tags" aria-label="Tools used">
              {tags.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          )}

          <dl className="case__meta">
            {meta.map(([label, value]) => (
              <div className="case__meta-item" key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>

          {links.length > 0 && (
            <div className="case__links">
              {links.map((link) => (
                <a className="button button--small" key={link.href} href={link.href} target="_blank" rel="noreferrer">
                  {link.label}
                  <span className="visually-hidden"> (opens in a new tab)</span>
                </a>
              ))}
            </div>
          )}
          {note && <p className="case__note">{note}</p>}
        </header>

        {hero && (
          <figure className="case__hero">
            <img src={hero.src} alt={hero.alt} loading="lazy" />
          </figure>
        )}

        {demo && <AuditDemo />}

        <div className={`case__body ${gallery.length ? "" : "case__body--full"}`}>
          <div className="case__sections">
            {sections.map((section) => (
              <section className="case__section" key={section.heading}>
                <h4 className="case__section-title">{section.heading}</h4>
                {section.body && <p className="case__text">{section.body}</p>}
                {section.list && (
                  <ul className="case__list">
                    {section.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {gallery.length > 0 && (
            <div className="case__gallery">
              {gallery.map((img) => (
                <figure className="case__shot" key={img.src}>
                  <img src={img.src} alt={img.alt} loading="lazy" />
                  <figcaption>{img.alt}</figcaption>
                </figure>
              ))}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
