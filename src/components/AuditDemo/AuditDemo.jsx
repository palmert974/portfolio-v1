import { useMemo, useState } from "react";
import { profiles, OFFICES, KEYWORDS } from "../../data/auditData.js";
import "./AuditDemo.scss";

const COLUMNS = [
  ["id", "Profile"],
  ["name", "Agent"],
  ["office", "Office"],
  ["department", "Department"],
  ["status", "Status"],
  ["lastChange", "Last change"],
];

const keywordLabel = Object.fromEntries(KEYWORDS.map((k) => [k.code, k.label]));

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
  const [status, setStatus] = useState("Active");
  const [keyword, setKeyword] = useState("");
  const [sort, setSort] = useState({ key: "name", dir: 1 });
  const [selectedId, setSelectedId] = useState(null);

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return profiles
      .filter((p) => office === "All" || p.office === office)
      .filter((p) => status === "All" || p.status === status)
      .filter((p) => !keyword || p.keywords.includes(keyword))
      .filter((p) => !q || p.name.toLowerCase().includes(q) || p.id.toLowerCase().includes(q))
      .sort((a, b) => String(a[sort.key]).localeCompare(String(b[sort.key])) * sort.dir);
  }, [query, office, status, keyword, sort]);

  const selected = profiles.find((p) => p.id === selectedId);

  const changeSort = (key) =>
    setSort((s) => ({ key, dir: s.key === key ? -s.dir : 1 }));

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
    <div className="audit" aria-label="Interactive access audit demo">
      <div className="audit__bar">
        <p className="audit__label">Live demo · made-up data</p>
        <p className="audit__count" aria-live="polite">
          {rows.length} of {profiles.length} profiles
        </p>
      </div>

      <div className="audit__filters">
        <label className="audit__field audit__field--grow">
          <span>Search</span>
          <input
            type="search"
            placeholder="Agent name or profile ID"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <label className="audit__field">
          <span>Office</span>
          <select value={office} onChange={(e) => setOffice(e.target.value)}>
            <option>All</option>
            {OFFICES.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </label>
        <label className="audit__field">
          <span>Status</span>
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option>All</option>
            <option>Active</option>
            <option>Inactive</option>
          </select>
        </label>
        <button className="button button--small audit__export" type="button" onClick={exportCsv} disabled={!rows.length}>
          Export CSV
        </button>
      </div>

      <div className="audit__chips" role="group" aria-label="Filter by access keyword">
        {KEYWORDS.map((k) => (
          <button
            key={k.code}
            type="button"
            className={`audit__chip ${keyword === k.code ? "audit__chip--on" : ""}`}
            aria-pressed={keyword === k.code}
            onClick={() => setKeyword((cur) => (cur === k.code ? "" : k.code))}
            title={k.label}
          >
            {k.code}
          </button>
        ))}
      </div>

      <div className="audit__layout">
        <div className="audit__table-wrap">
          <table className="audit__table">
            <caption className="visually-hidden">Agent access profiles. Select a row to see details.</caption>
            <thead>
              <tr>
                {COLUMNS.map(([key, label]) => (
                  <th key={key} scope="col" aria-sort={sort.key === key ? (sort.dir === 1 ? "ascending" : "descending") : "none"}>
                    <button type="button" className="audit__sort" onClick={() => changeSort(key)}>
                      {label}
                      <span aria-hidden="true">{sort.key === key ? (sort.dir === 1 ? " ↑" : " ↓") : ""}</span>
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((p) => (
                <tr
                  key={p.id}
                  className={p.id === selectedId ? "audit__row audit__row--selected" : "audit__row"}
                  onClick={() => setSelectedId(p.id)}
                >
                  <td>
                    <button type="button" className="audit__row-button" onClick={() => setSelectedId(p.id)}>
                      {p.id}
                    </button>
                  </td>
                  <td>{p.name}</td>
                  <td>{p.office}</td>
                  <td>{p.department}</td>
                  <td>
                    <span className={`audit__status audit__status--${p.status.toLowerCase()}`}>{p.status}</span>
                  </td>
                  <td>{p.lastChange}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {!rows.length && <p className="audit__empty">No profiles match these filters.</p>}
        </div>

        <aside className="audit__detail" aria-live="polite">
          {selected ? (
            <>
              <h5 className="audit__detail-title">{selected.name}</h5>
              <p className="audit__detail-sub">
                {selected.id} · {selected.department} · {selected.office}
              </p>
              <h6>Access keywords</h6>
              <ul className="audit__keywords">
                {selected.keywords.map((k) => (
                  <li key={k}>
                    <strong>{k}</strong> {keywordLabel[k]}
                  </li>
                ))}
              </ul>
              <h6>Change history</h6>
              <ol className="audit__history">
                {selected.history.map((h) => (
                  <li key={h.date + h.change}>
                    <time dateTime={h.date}>{h.date}</time> {h.change}
                  </li>
                ))}
              </ol>
            </>
          ) : (
            <p className="audit__hint">Select a profile to see its access keywords and change history.</p>
          )}
        </aside>
      </div>
    </div>
  );
}
