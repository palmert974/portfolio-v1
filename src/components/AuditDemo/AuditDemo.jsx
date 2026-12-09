import { useEffect, useMemo, useRef, useState } from "react";
import { profiles, OFFICES, DEPARTMENTS, KEYWORDS, DUTY_CODES, LAST_REFRESH } from "../../data/auditData.js";
import "./AuditDemo.scss";

// Report-screen layout modeled on the access audit screen I built at work:
// filters, a dark-header grid, keyword links to a reference sheet, and a read-only View dialog.
const COLUMNS = [
  ["id", "Profile"],
  ["office", "Office"],
  ["name", "Agent"],
  ["department", "Department", true],
  ["keywords", "Keywords"],
  ["dutyCode", "Duty", true],
  ["status", "Status"],
  ["lastChange", "Last modified", true],
];

const keywordInfo = Object.fromEntries(KEYWORDS.map((k) => [k.code, k]));
const dutyLabel = Object.fromEntries(DUTY_CODES.map((d) => [d.code, d.label]));

const formatDate = (iso) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

function toCsv(rows) {
  const header = ["Profile", "Office", "Agent", "Department", "Keywords", "Duty code", "Status", "Last modified", "Modified by"];
  const lines = rows.map((r) =>
    [r.id, r.office, r.name, r.department, r.keywords.join(" "), r.dutyCode, r.status, r.lastChange, r.modifiedBy]
      .map((v) => `"${String(v).replace(/"/g, '""')}"`)
      .join(",")
  );
  return [header.join(","), ...lines].join("\n");
}

function Dialog({ title, onClose, children, wide }) {
  const ref = useRef(null);
  useEffect(() => {
    ref.current?.focus();
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="audit-dialog" role="presentation" onClick={onClose}>
      <div
        className={`audit-dialog__box ${wide ? "audit-dialog__box--wide" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        tabIndex={-1}
        ref={ref}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="audit-dialog__head">
          <p className="audit-dialog__title">{title}</p>
          <button type="button" className="audit-dialog__close" onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>
        <div className="audit-dialog__body">{children}</div>
      </div>
    </div>
  );
}

export default function AuditDemo() {
  const [query, setQuery] = useState("");
  const [office, setOffice] = useState("All");
  const [department, setDepartment] = useState("All");
  const [status, setStatus] = useState("All");
  const [sort, setSort] = useState({ key: "name", dir: 1 });
  const [viewId, setViewId] = useState(null);
  const [showReference, setShowReference] = useState(false);
  const [highlight, setHighlight] = useState("");

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return profiles
      .filter((p) => office === "All" || p.office === office)
      .filter((p) => department === "All" || p.department === department)
      .filter((p) => status === "All" || p.status === status)
      .filter((p) => !q || p.name.toLowerCase().includes(q) || p.id.toLowerCase().includes(q))
      .sort((a, b) => String(a[sort.key]).localeCompare(String(b[sort.key])) * sort.dir);
  }, [query, office, department, status, sort]);

  const summary = useMemo(
    () => ({
      active: rows.filter((p) => p.status === "Active").length,
      inactive: rows.filter((p) => p.status === "Inactive").length,
      admins: rows.filter((p) => p.admin).length,
    }),
    [rows]
  );

  const viewing = profiles.find((p) => p.id === viewId);
  const changeSort = (key) => setSort((s) => ({ key, dir: s.key === key ? -s.dir : 1 }));
  const openReference = (code = "") => {
    setHighlight(code);
    setShowReference(true);
  };

  const exportCsv = () => {
    const blob = new Blob([toCsv(rows)], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "access-audit-demo.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const clearFilters = () => {
    setQuery("");
    setOffice("All");
    setDepartment("All");
    setStatus("All");
  };

  return (
    <div className="audit" aria-label="Interactive access audit demo with made-up data">
      <div className="audit__titlebar">
        <div>
          <p className="audit__title">Agent Access Audit</p>
          <p className="audit__refresh">
            Last data refresh: <strong>{formatDate(LAST_REFRESH)}</strong>
            <span className="audit__pill">Read only</span>
            <span className="audit__pill audit__pill--demo">Made-up data</span>
          </p>
        </div>
        <button type="button" className="audit__link-button" onClick={() => openReference()}>
          Keyword reference
        </button>
      </div>

      <div className="audit__filters">
        <label className="audit__field audit__field--search">
          <span>Search</span>
          <input type="search" placeholder="Agent name or profile" value={query} onChange={(e) => setQuery(e.target.value)} />
        </label>
        <label className="audit__field">
          <span>Office</span>
          <select value={office} onChange={(e) => setOffice(e.target.value)}>
            <option value="All">All</option>
            {OFFICES.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </label>
        <label className="audit__field">
          <span>Department</span>
          <select value={department} onChange={(e) => setDepartment(e.target.value)}>
            <option value="All">All</option>
            {DEPARTMENTS.map((d) => (
              <option key={d}>{d}</option>
            ))}
          </select>
        </label>
        <label className="audit__field">
          <span>Status</span>
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="All">All</option>
            <option>Active</option>
            <option>Inactive</option>
          </select>
        </label>
        <div className="audit__buttons">
          <button type="button" className="audit__btn audit__btn--ghost" onClick={clearFilters}>
            Clear
          </button>
          <button type="button" className="audit__btn" onClick={exportCsv} disabled={!rows.length}>
            Export CSV
          </button>
        </div>
      </div>

      <div className="audit__summary" aria-live="polite">
        <span>
          <strong>{rows.length}</strong> records
        </span>
        <span className="audit__dot audit__dot--green">{summary.active} active</span>
        <span className="audit__dot audit__dot--red">{summary.inactive} inactive</span>
        <span className="audit__dot audit__dot--amber">{summary.admins} with admin access</span>
      </div>

      <div className="audit__grid-wrap">
        <table className="audit__grid">
          <caption className="visually-hidden">Agent access profiles. Select a profile to view details.</caption>
          <thead>
            <tr>
              {COLUMNS.map(([key, label, wide]) => (
                <th
                  key={key}
                  scope="col"
                  className={wide ? "audit__wide" : undefined}
                  aria-sort={sort.key === key ? (sort.dir === 1 ? "ascending" : "descending") : "none"}
                >
                  {key === "keywords" ? (
                    label
                  ) : (
                    <button type="button" className="audit__sort" onClick={() => changeSort(key)}>
                      {label}
                      <span aria-hidden="true">{sort.key === key ? (sort.dir === 1 ? " ▲" : " ▼") : ""}</span>
                    </button>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((p) => (
              <tr key={p.id}>
                <td>
                  <button type="button" className="audit__profile" onClick={() => setViewId(p.id)}>
                    {p.id}
                  </button>
                </td>
                <td>{p.office}</td>
                <td>
                  <span className="audit__agent">{p.name}</span>
                  {p.admin && <span className="audit__admin">Admin</span>}
                </td>
                <td className="audit__wide audit__nowrap">{p.department}</td>
                <td>
                  <span className="audit__keywords">
                    {p.keywords.map((k) => (
                      <button
                        key={k}
                        type="button"
                        className={keywordInfo[k].admin ? "audit__kw audit__kw--admin" : "audit__kw"}
                        title={keywordInfo[k].label}
                        onClick={() => openReference(k)}
                      >
                        {k}
                      </button>
                    ))}
                  </span>
                </td>
                <td className="audit__wide" title={dutyLabel[p.dutyCode]}>
                  {p.dutyCode}
                </td>
                <td>
                  <span className={`audit__status audit__status--${p.status.toLowerCase()}`}>{p.status}</span>
                </td>
                <td className="audit__wide">
                  <span className="audit__date">{formatDate(p.lastChange)}</span>
                  <span className="audit__by">{p.modifiedBy}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!rows.length && <p className="audit__empty">No records match these filters.</p>}
      </div>

      {viewing && (
        <Dialog title={`View profile ${viewing.id}`} onClose={() => setViewId(null)} wide>
          <div className="audit-view">
            <section className="audit-view__block">
              <p className="audit-view__heading">Agent</p>
              <dl className="audit-view__list">
                <div><dt>Name</dt><dd>{viewing.name}</dd></div>
                <div><dt>Department</dt><dd>{viewing.department}</dd></div>
                <div><dt>Office</dt><dd>{viewing.office}</dd></div>
              </dl>
            </section>
            <section className="audit-view__block">
              <p className="audit-view__heading">Access profile</p>
              <dl className="audit-view__list">
                <div><dt>Status</dt><dd><span className={`audit__status audit__status--${viewing.status.toLowerCase()}`}>{viewing.status}</span></dd></div>
                <div><dt>Duty code</dt><dd>{viewing.dutyCode} · {dutyLabel[viewing.dutyCode]}</dd></div>
                <div>
                  <dt>Keywords</dt>
                  <dd className="audit-view__kws">
                    {viewing.keywords.map((k) => (
                      <span key={k} className={keywordInfo[k].admin ? "audit__kw audit__kw--admin audit__kw--static" : "audit__kw audit__kw--static"}>
                        {k} · {keywordInfo[k].label}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>
            </section>
            <section className="audit-view__block">
              <p className="audit-view__heading">Audit</p>
              <dl className="audit-view__list">
                <div><dt>Created</dt><dd>{formatDate(viewing.created)} by {viewing.createdBy}</dd></div>
                <div><dt>Last modified</dt><dd>{formatDate(viewing.lastChange)} by {viewing.modifiedBy}</dd></div>
              </dl>
            </section>
          </div>
          <p className="audit-view__heading audit-view__heading--history">History</p>
          <table className="audit__grid audit__grid--small">
            <thead>
              <tr>
                <th scope="col">Date</th>
                <th scope="col">User</th>
                <th scope="col">Action</th>
              </tr>
            </thead>
            <tbody>
              {viewing.history.map((h) => (
                <tr key={h.date + h.action}>
                  <td className="audit__nowrap">{formatDate(h.date)}</td>
                  <td className="audit__nowrap">{h.user}</td>
                  <td>{h.action}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Dialog>
      )}

      {showReference && (
        <Dialog title="Keyword reference" onClose={() => setShowReference(false)}>
          <ul className="audit-ref">
            {KEYWORDS.map((k) => (
              <li key={k.code} className={k.code === highlight ? "audit-ref__item audit-ref__item--on" : "audit-ref__item"}>
                <span className={k.admin ? "audit__kw audit__kw--admin audit__kw--static" : "audit__kw audit__kw--static"}>{k.code}</span>
                <span>
                  <strong>{k.label}</strong>
                  <span className="audit-ref__note">{k.note}</span>
                </span>
              </li>
            ))}
          </ul>
        </Dialog>
      )}
    </div>
  );
}
