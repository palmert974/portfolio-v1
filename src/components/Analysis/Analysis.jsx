import { analysis } from "../../data/content.js";
import "./Analysis.scss";

export default function Analysis() {
  return (
    <section className="section section--dark analysis" id="analysis" aria-labelledby="analysis-title">
      <div className="container">
        <h2 className="section__title" id="analysis-title">Analysis work</h2>
        <p className="section__intro">
          A lot of my job is finding out why the numbers don't match. I trace data across systems, prove the cause
          with queries and size the impact before anyone changes code.
        </p>
        <ul className="analysis__grid">
          {analysis.map((item) => (
            <li className={`analysis__card analysis__card--${item.color}`} key={item.title}>
              <p className="analysis__figure">{item.figure}</p>
              <h3 className="analysis__title">{item.title}</h3>
              <p className="analysis__text">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
