import { useMemo, useState } from "react";
import { skillGroups, skillTiles } from "../../data/content.js";
import "./Skills.scss";

const FIRST_LOOK = 12;

const initials = (name) =>
  name
    .split(/[\s/]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

export default function Skills() {
  const [group, setGroup] = useState("all");
  const [showAll, setShowAll] = useState(false);

  // "All" leads with my strongest skills, then the rest.
  const tiles = useMemo(
    () =>
      group === "all"
        ? [...skillTiles.filter((t) => t.top), ...skillTiles.filter((t) => !t.top)]
        : skillTiles.filter((t) => t.group === group),
    [group]
  );
  // "All" starts with the top 12; a single group always shows everything in it.
  const visible = group === "all" && !showAll ? tiles.slice(0, FIRST_LOOK) : tiles;

  return (
    <section className="section skills" id="skills" aria-labelledby="skills-title">
      <div className="container">
        <h2 className="section__title" id="skills-title">Languages and tools</h2>
        <p className="section__intro">Things I used on real work this year. Hover a skill to see where.</p>

        <div className="skills__filters" role="group" aria-label="Filter skills">
          {skillGroups.map(([key, label]) => (
            <button
              key={key}
              type="button"
              className={`skills__filter ${group === key ? "skills__filter--on" : ""}`}
              aria-pressed={group === key}
              onClick={() => setGroup(key)}
            >
              {label}
              <span className="skills__count">
                {key === "all" ? skillTiles.length : skillTiles.filter((t) => t.group === key).length}
              </span>
            </button>
          ))}
        </div>

        <ul className="skills__grid" aria-live="polite">
          {visible.map((tile) => (
            <li className={`skill skill--${tile.group}`} key={tile.name} tabIndex={0}>
              <span className="skill__logo">
                {tile.icon ? (
                  <img src={tile.icon} alt="" width="28" height="28" loading="lazy" />
                ) : (
                  <span className="skill__initials" aria-hidden="true">{initials(tile.name)}</span>
                )}
              </span>
              <span className="skill__name">{tile.name}</span>
              <span className="skill__use" role="note">{tile.use}</span>
            </li>
          ))}
        </ul>

        {group === "all" && tiles.length > FIRST_LOOK && (
          <button type="button" className="skills__more" onClick={() => setShowAll((s) => !s)} aria-expanded={showAll}>
            {showAll ? "Show fewer" : `Show all ${tiles.length} skills`}
          </button>
        )}
      </div>
    </section>
  );
}
