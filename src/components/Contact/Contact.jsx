import { useState } from "react";
import { contact, references, resumes } from "../../data/content.js";
import "./Contact.scss";

export default function Contact() {
  const [state, setState] = useState("idle");

  const submit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setState("sending");
    try {
      const res = await fetch(contact.formspree, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error("Request failed");
      form.reset();
      setState("sent");
    } catch {
      setState("error");
    }
  };

  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <div className="container contact__layout">
        <div>
          <h2 className="section__title" id="contact-title">Let's talk</h2>
          <p className="contact__lead">
            The fastest way to reach me is email: <a href={`mailto:${contact.email}`}>{contact.email}</a>. I'm also on{" "}
            <a href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn</a> and{" "}
            <a href={contact.github} target="_blank" rel="noreferrer">GitHub</a>.
          </p>

          <h3 className="contact__subtitle" id="resume">Resume</h3>
          <p className="contact__muted">One page each, tuned for the kind of role.</p>
          <ul className="contact__resumes">
            {resumes.map((r) => (
              <li key={r.file}>
                <a className="button" href={r.file} target="_blank" rel="noreferrer">
                  {r.label} <span aria-hidden="true">PDF</span>
                  <span className="visually-hidden"> resume, PDF, opens in a new tab</span>
                </a>
              </li>
            ))}
          </ul>

          <h3 className="contact__subtitle">References</h3>
          <ul className="contact__refs">
            {references.map(([name, role]) => (
              <li key={name}>
                <strong>{name}</strong> <span>{role}</span>
              </li>
            ))}
          </ul>
          <p className="contact__muted">Contact details on request.</p>
        </div>

        <form className="contact__form" onSubmit={submit}>
          <h3 className="contact__subtitle contact__subtitle--form">Send a message</h3>
          <label className="contact__field">
            <span>Name</span>
            <input name="name" autoComplete="name" required />
          </label>
          <label className="contact__field">
            <span>Email</span>
            <input name="email" type="email" autoComplete="email" required />
          </label>
          <label className="contact__field">
            <span>Message</span>
            <textarea name="message" rows="5" required />
          </label>
          <button className="button button--primary" type="submit" disabled={state === "sending"}>
            {state === "sending" ? "Sending..." : "Send message"}
          </button>
          <p className="contact__status" role="status">
            {state === "sent" && "Thank you. Your message is on its way."}
            {state === "error" && "That didn't go through. Please email me instead."}
          </p>
        </form>
      </div>
    </section>
  );
}
