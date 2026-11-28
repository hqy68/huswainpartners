"use client";

import { useState, type FormEvent } from "react";

type Status = "idle" | "sending" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus("sending");
    setFieldErrors({});
    setMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) {
        setFieldErrors(json.fields ?? {});
        setMessage(json.error ?? "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }
      form.reset();
      setStatus("success");
      setMessage("Thanks! We'll reach out within 24 hours to schedule your first session.");
    } catch {
      setStatus("error");
      setMessage("Network error — please try again in a moment.");
    }
  }

  const err = (name: string) =>
    fieldErrors[name] ? <small className="field-error">{fieldErrors[name]}</small> : null;

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <div className="form-row">
        <label>
          <span>Full name *</span>
          <input name="name" type="text" placeholder="Jordan Lee" required autoComplete="name" />
          {err("name")}
        </label>
        <label>
          <span>Email *</span>
          <input name="email" type="email" placeholder="you@example.com" required autoComplete="email" />
          {err("email")}
        </label>
      </div>
      <div className="form-row">
        <label>
          <span>I am a…</span>
          <select name="role" defaultValue="Student">
            <option>Student</option>
            <option>Parent</option>
            <option>DECA Advisor</option>
          </select>
        </label>
        <label>
          <span>School</span>
          <input name="school" type="text" placeholder="Your high school" />
        </label>
      </div>
      <label>
        <span>DECA event / cluster</span>
        <input name="event" type="text" placeholder="e.g. Hospitality Services Team Decision Making" />
      </label>
      <label>
        <span>What are your goals? *</span>
        <textarea name="message" rows={4} placeholder="Tell us where you are now and where you want to go (Provincials, States, ICDC…)" required />
        {err("message")}
      </label>
      {/* honeypot */}
      <input name="website" type="text" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />

      <button className="btn btn-gold btn-lg btn-block" type="submit" disabled={status === "sending"}>
        {status === "sending" ? <span className="spinner" /> : "Book My Free Consultation"}
      </button>
      {message && <p className={`form-msg ${status}`}>{message}</p>}
    </form>
  );
}
