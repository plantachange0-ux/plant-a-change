 "use client";
import { FormEvent, useState } from "react";
import { siteConfig } from "@/lib/site";

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "");
    const email = String(data.get("email") || "");
    const message = String(data.get("message") || "");
    const subject = encodeURIComponent(`Plant a Change website inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }
  return <form className="contact-form" onSubmit={handleSubmit}>
    <label>Your name<input name="name" required maxLength={80} placeholder="Your name"/></label>
    <label>Email address<input name="email" type="email" required maxLength={120} placeholder="you@example.com"/></label>
    <label>Your message<textarea name="message" required rows={6} maxLength={3000} placeholder="Tell us what you have in mind..."/></label>
    <button className="button" type="submit">Prepare email <span aria-hidden="true">→</span></button>
    {sent && <p className="form-note" role="status">Your email app should open with your message. This starter form does not store submissions.</p>}
  </form>;
}
