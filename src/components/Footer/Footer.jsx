import { contact } from "../../data/content.js";
import "./Footer.scss";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner container">
        <p>
          Designed and built by Tamara Palmer with React and SCSS.{" "}
          <a href={`${contact.github}/portfolio-v1`} target="_blank" rel="noreferrer">Read the source</a>.
        </p>
        <p>© {new Date().getFullYear()}</p>
      </div>
    </footer>
  );
}
