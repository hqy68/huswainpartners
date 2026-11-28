"use client";

import { useState, type FormEvent } from "react";
import { useLang } from "@/lib/i18n";

type Status = "idle" | "sending" | "success" | "error";
type MsgKey = "success" | "error" | "fixFields" | "network" | null;

export default function ContactForm() {
  const { t } = useLang();
  const f = t.form;
  const [status, setStatus] = useState<Status>("idle");
  // Store message *keys*, not text, so messages follow the language toggle.
  const [msgKey, setMsgKey] = useState<MsgKey>(null);
  const [errorFields, setErrorFields] = useState<string[]>([]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus("sending");
    setErrorFields([]);
    setMsgKey(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) {
        const fields = Object.keys(json.fields ?? {});
        setErrorFields(fields);
        setMsgKey(fields.length ? "fixFields" : "error");
        setStatus("error");
        return;
      }
      form.reset();
      setStatus("success");
      setMsgKey("success");
    } catch {
      setStatus("error");
      setMsgKey("network");
    }
  }

  const err = (name: string) =>
    errorFields.includes(name) ? (
      <small className="field-error">{f.fieldErrors[name] ?? f.fixFields}</small>
    ) : null;

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <div className="form-row">
        <label>
          <span>{f.name}</span>
          <input name="name" type="text" placeholder={f.namePh} required autoComplete="name" />
          {err("name")}
        </label>
        <label>
          <span>{f.email}</span>
          <input name="email" type="email" placeholder={f.emailPh} required autoComplete="email" />
          {err("email")}
        </label>
      </div>
      <div className="form-row">
        <label>
          <span>{f.role}</span>
          <select name="role" defaultValue="Student">
            {f.roles.map((r) => (
              <option key={r.value} value={r.value}>
                {r.label}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span>{f.school}</span>
          <input name="school" type="text" placeholder={f.schoolPh} />
        </label>
      </div>
      <label>
        <span>{f.event}</span>
        <input name="event" type="text" placeholder={f.eventPh} />
      </label>
      <label>
        <span>{f.message}</span>
        <textarea name="message" rows={4} placeholder={f.messagePh} required />
        {err("message")}
      </label>
      {/* honeypot */}
      <input name="website" type="text" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />

      <button className="btn btn-gold btn-lg btn-block" type="submit" disabled={status === "sending"}>
        {status === "sending" ? <span className="spinner" /> : f.submit}
      </button>
      {msgKey && <p className={`form-msg ${status}`}>{f[msgKey]}</p>}
    </form>
  );
}
