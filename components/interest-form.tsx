"use client";

import { useState, type FormEvent } from "react";

type Props = { mode: "participation" | "contact" };

export function InterestForm({ mode }: Props) {
  const [notice, setNotice] = useState("");
  const participation = mode === "participation";
  const title = participation ? "Prepare an interest note" : "Prepare a contact note";

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = participation ? "Mamozai Worldwide — participation interest" : "Mamozai platform — question or correction";
    const lines = [
      "Mamozai platform — message prepared on this device",
      "",
      `Name: ${String(form.get("name") || "Not provided")}`,
      ...(participation ? [`Area of interest: ${String(form.get("interest") || "Not provided")}`, `Country or region: ${String(form.get("region") || "Not provided")}`] : []),
      ...(participation ? [`Email for reply: ${String(form.get("email") || "Not provided")}`] : []),
      `Subject: ${subject}`,
      "",
      `Message: ${String(form.get("message") || "")}`,
      "",
      "This file was prepared in the browser. It has not been sent to or stored by the Mamozai platform.",
    ];
    const file = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(file);
    const link = document.createElement("a");
    link.href = url;
    link.download = participation ? "mamozai-participation-note.txt" : "mamozai-contact-note.txt";
    link.click();
    URL.revokeObjectURL(url);
    setNotice("A text note was downloaded to this device. It has not been sent or saved to the Mamozai platform.");
    event.currentTarget.reset();
  }

  return (
    <section className="form-panel" aria-labelledby="form-title">
      <h2 id="form-title">{title}</h2>
      <p className="form-note">Your entries stay in this browser while you prepare a note. The platform has no receiving inbox connected, so nothing is transmitted or registered.</p>
      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Name (optional)</label><input id="name" name="name" autoComplete="name" maxLength={100} />
        {participation && <>
          <label htmlFor="interest">Area of interest</label><select id="interest" name="interest" defaultValue=""><option value="" disabled>Select an area</option><option>Heritage documentation</option><option>Education and youth</option><option>Professional exchange</option><option>Translation review</option><option>Community events</option><option>Research</option><option>Other</option></select>
          <label htmlFor="region">Country or region (optional)</label><input id="region" name="region" maxLength={100} placeholder="For example, Pakistan, Afghanistan, Europe" />
          <label htmlFor="email">Email for reply (optional)</label><input id="email" name="email" type="email" autoComplete="email" maxLength={160} />
        </>}
        <label htmlFor="message">{participation ? "A short note (optional)" : "Question, correction or source note"}</label><textarea id="message" name="message" maxLength={2000} required={!participation} />
        <div className="page-actions"><button type="submit" className="button button-dark">Download my note</button></div>
      </form>
      {notice && <p className="form-status" role="status">{notice}</p>}
    </section>
  );
}
