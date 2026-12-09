import { useEffect, useMemo, useState } from "react";
import { profiles, OFFICES, KEYWORDS } from "../../data/auditData.js";
import "./AuditDemo.scss";

const COLUMNS = [
  ["name", "Agent"],
  ["office", "Office"],
  ["department", "Department", true],
  ["status", "Status"],
];

const NAV = ["Overview", "Profiles", "Offices", "Keywords", "Reports"];
const keywordLabel = Object.fromEntries(KEYWORDS.map((k) => [k.code, k.label]));
const AVATAR_COLORS = ["#0f766e", "#4f46e5", "#be185d", "#b45309", "#1d4ed8", "#15803d", "#7c3aed"];

const initials = (name) => name.split(" ").map((n) => n[0]).join("");
// Color from the name, so neighbors in the list get different colors.
const avatarColor = (name) => AVATAR_COLORS[[...name].reduce((sum, c) => sum + c.charCodeAt(0), 0) % AVATAR_COLORS.length];

function toCsv(rows) {
  const header = ["Profile", "Agent", "Office", "Department", "Status", "Keywords", "Last change"];
  const lines = rows.map((r) =>
    [r.id, r.name, r.office, r.department, r.status, r.keywords.join(" "), r.lastChange]
      .map((v) => `"${String(v).replace(/"/g, '""')}"`)
      .join(",")
  );
  return [header.join(","), ...lines].join("\n");
}

export default function AuditDemo() {
  const [query, setQuery] = useState("");
  const [office, setOffice] = useState("All");
  const [status, setStatus] = useState("All");
  const [keyword, setKeyword] = useState("");
  const [sort, setSort] = useState({ key: "name", dir: 1 });
  const [selectedId, setSelectedId] = useState(null);

  // Every filter except status, so the cards and chart count across both statuses.
  const matching = useMemo(() => {
    const q = query.trim().toLowerCase();
    return profiles
      .filter((p) => office === "All" || p.office === office)
      .filter((p) => !keyword || p.keywords.includes(keyword))
      .filter((p) => !q || p.name.toLowerCase().includes(q) || p.id.toLowerCase().includes(q));
  }, [query, office, keyword]);

  const rows = useMemo(
    () =>
      matching
        .filter((p) => status === "All" || p.status === status)
        .sort((a, b) => String(a[sort.key]).localeCompare(String(b[sort.key])) * sort.dir),
    [matching, status, sort]
  );

  const stats = useMemo(
    () => [
      { label: "Active profiles", value: matching.filter((p) => p.status === "Active").length, note: "Can sign in today", tone: "green" },
      { label: "Inactive", value: matching.filter((p) => p.status === "Inactive").length, note: "Review for removal", tone: "rose" },
      { label: "Admin access", value: matching.filter((p) => p.keywords.includes("ADM")).length, note: "Highest-risk keyword", tone: "amber" },
      { label: "Offices", value: new Set(matching.map((p) => p.office)).size, note: "In this view", tone: "indigo" },
    ],
    [matching]
  );

  // Profiles per keyword, ignoring the keyword filter itself so the chart stays a full picture.
  const keywordCounts = useMemo(() => {
    const q = query.trim().toLowerCase();
    const base = profiles
      .filter((p) => office === "All" || p.office === office)
      .filter((p) => status === "All" || p.status === status)
      .filter((p) => !q || p.name.toLowerCase().includes(q) || p.id.toLowerCase().includes(q));
    const max = Math.max(1, ...KEYWORDS.map((k) => base.filter((p) => p.keywords.includes(k.code)).length));
    return KEYWORDS.map((k) => {
      const count = base.filter((p) => p.keywords.includes(k.code)).length;
      return { ...k, count, pct: Math.round((count / max) * 100) };
    });
  }, [query, office, status]);

  const selected = profiles.find((p) => p.id === selectedId);

  useEffect(() => {
    if (!selected) return undefined;
    const onKey = (e) => e.key === "Escape" && setSelectedId(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  const changeSort = (key) => setSort((s) => ({ key, dir: s.key === key ? -s.dir : 1 }));

  const exportCsv = () => {
    const blob = new Blob([toCsv(rows)], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "access-audit-demo.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="app" aria-label="Interactive access audit demo with made-up data">
      <aside className="app__sidebar" aria-label="Demo navigation">
        <p className="app__brand">
          <span className="app__logo" aria-hidden="true">A</span>
          AccessHub
        </p>
        <ul className="app__nav">
          {NAV.map((item) => (
            <li key={item} className={item === "Profiles" ? "app__nav-item app__nav-item--on" : "app__nav-item"}>
              {item}
            </li>
          ))}
        </ul>
        <p className="app__demo-note">Demo with made-up data</p>
      </aside>

      <div className="app__main">
        <div className="app__topbar">
          <div>
            <p className="app__crumb">Access audit / Profiles</p>
            <p className="app__heading">Agent access profiles</p>
          </div>
          <div className="app__actions">
            <label className="app__search">
              <span className="visually-hidden">Search agents</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              <input type="search" placeholder="Search name or ID" value={query} onChange={(e) => setQuery(e.target.value)} />
            </label>
            <button className="app__button" type="button" onClick={exportCsv} disabled={!rows.length}>
              Export CSV
            </button>
          </div>
        </div>

        <ul className="app__stats">
          {stats.map((s) => (
            <li key={s.label} className={`app__stat app__stat--${s.tone}`}>
              <p className="app__stat-label">{s.label}</p>
              <p className="app__stat-value">{s.value}</p>
              <p className="app__stat-note">{s.note}</p>
            </li>
          ))}
        </ul>

        <div className="app__panels">
          <section className="app__card app__chart" aria-label="Profiles by access keyword">
            <div className="app__card-head">
              <p className="app__card-title">Access by keyword</p>
              <p className="app__card-sub">{keyword ? "Click again to clear" : "Click a bar to filter"}</p>
            </div>
            <ul className="app__bars">
              {keywordCounts.map((k) => (
                <li key={k.code}>
                  <button
                    type="button"
                    className={`app__bar ${keyword === k.code ? "app__bar--on" : ""} ${keyword && keyword !== k.code ? "app__bar--dim" : ""}`}
                    aria-pressed={keyword === k.code}
                    onClick={() => setKeyword((cur) => (cur === k.code ? "" : k.code))}
                  >
                    <span className="app__bar-label">{k.label}</span>
                    <span className="app__bar-count">{k.count}</span>
                    <span className="app__bar-track">
                      <span className="app__bar-fill" style={{ width: `${k.pct}%` }} />
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </section>

          <section className="app__card app__table-card" aria-label="Profiles table">
            <div className="app__card-head app__card-head--table">
              <div className="app__segmented" role="group" aria-label="Status">
                {["All", "Active", "Inactive"].map((s) => (
                  <button
                    key={s}
                    type="button"
                    className={status === s ? "app__segment app__segment--on" : "app__segment"}
                    aria-pressed={status === s}
                    onClick={() => setStatus(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
              <label className="app__select">
                <span className="visually-hidden">Office</span>
                <select value={office} onChange={(e) => setOffice(e.target.value)}>
                  <option value="All">All offices</option>
                  {OFFICES.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </label>
              <p className="app__count" aria-live="polite">
                {rows.length} of {profiles.length}
              </p>
            </div>

            <div className="app__table-wrap">
              <table className="app__table">
                <caption className="visually-hidden">Agent access profiles. Select an agent to open details.</caption>
                <thead>
                  <tr>
                    {COLUMNS.map(([key, label, wide]) => (
                      <th
                        key={key}
                        scope="col"
                        className={wide ? "app__wide" : undefined}
                        aria-sort={sort.key === key ? (sort.dir === 1 ? "ascending" : "descending") : "none"}
                      >
                        <button type="button" className="app__sort" onClick={() => changeSort(key)}>
                          {label}
                          <span aria-hidden="true">{sort.key === key ? (sort.dir === 1 ? " ↑" : " ↓") : ""}</span>
                        </button>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((p) => (
                    <tr key={p.id} className={p.id === selectedId ? "app__row app__row--on" : "app__row"}>
                      <td>
                        <button type="button" className="app__person" onClick={() => setSelectedId(p.id)}>
                          <span className="app__avatar" style={{ background: avatarColor(p.name) }} aria-hidden="true">
                            {initials(p.name)}
                          </span>
                          <span>
                            <span className="app__person-name">{p.name}</span>
                            <span className="app__person-id">{p.id}</span>
                          </span>
                        </button>
                      </td>
                      <td>{p.office}</td>
                      <td className="app__wide">{p.department}</td>
                      <td>
                        <span className={`app__status app__status--${p.status.toLowerCase()}`}>{p.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {!rows.length && <p className="app__empty">No profiles match these filters.</p>}
            </div>
          </section>
        </div>

        <aside className={`app__drawer ${selected ? "app__drawer--open" : ""}`} aria-hidden={!selected} aria-live="polite">
          {selected && (
            <>
              <div className="app__drawer-head">
                <span className="app__avatar app__avatar--lg" style={{ background: avatarColor(selected.name) }} aria-hidden="true">
                  {initials(selected.name)}
                </span>
                <div>
                  <p className="app__drawer-name">{selected.name}</p>
                  <p className="app__drawer-sub">
                    {selected.id} · {selected.department} · {selected.office}
                  </p>
                </div>
                <button type="button" className="app__close" onClick={() => setSelectedId(null)} aria-label="Close details">
                  ×
                </button>
              </div>
              <p className="app__drawer-label">Access keywords</p>
              <ul className="app__keywords">
                {selected.keywords.map((k) => (
                  <li key={k} className={k === "ADM" ? "app__keyword app__keyword--risk" : "app__keyword"}>
                    <strong>{k}</strong> {keywordLabel[k]}
                  </li>
                ))}
              </ul>
              <p className="app__drawer-label">Change history</p>
              <ol className="app__history">
                {selected.history.map((h) => (
                  <li key={h.date + h.change}>
                    <span className="app__history-dot" aria-hidden="true" />
                    <span>
                      <span className="app__history-change">{h.change}</span>
                      <time dateTime={h.date}>{h.date}</time>
                    </span>
                  </li>
                ))}
              </ol>
            </>
          )}
        </aside>
      </div>
    </div>
  );
}
