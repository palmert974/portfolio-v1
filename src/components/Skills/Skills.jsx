import { useMemo, useState } from "react";
import { skillGroups, skillTiles } from "../../data/content.js";
import "./Skills.scss";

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
  const tiles = useMemo(
    () => (group === "all" ? skillTiles : skillTiles.filter((t) => t.group === group)),
    [group]
  );

  return (
    <section className="section skills" id="skills" aria-labelledby="skills-title">
      <div className="container">
        <h2 className="section__title" id="skills-title">Languages and tools</h2>
        <p className="section__intro">
          Everything here is something I used on real work this year, at AAA, for a client or in my own projects.
        </p>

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
          {tiles.map((tile) => (
            <li className={`skill skill--${tile.group}`} key={tile.name}>
              <span className="skill__logo">
                {tile.icon ? (
                  <img src={tile.icon} alt="" width="40" height="40" loading="lazy" />
                ) : (
                  <span className="skill__initials" aria-hidden="true">{initials(tile.name)}</span>
                )}
              </span>
              <span className="skill__name">{tile.name}</span>
              <span className="skill__use">{tile.use}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
