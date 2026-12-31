"use client";
import { FormEvent, useState } from "react";
import { siteConfig } from "@/lib/site";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [prepared, setPrepared] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const subject = encodeURIComponent(`A letter for Plant a Change from ${name.trim()}`);
    const body = encodeURIComponent(`Dear Plant a Change,\n\n${message.trim()}\n\nFrom,\n${name.trim()}\n${email.trim()}`);
    const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(siteConfig.email)}&su=${subject}&body=${body}`;
    const gmailWindow = window.open(gmailComposeUrl, "_blank", "noopener,noreferrer");
    if (!gmailWindow) {
      window.location.href = gmailComposeUrl;
    }
    setPrepared(true);
  }

  return <div className="letter-composer">
    <form className="contact-form letter-writing-form" onSubmit={handleSubmit}>
      <div className="letter-form-heading"><span className="handwritten">Let’s write a little letter</span><span aria-hidden="true">✿</span></div>
      <label htmlFor="letter-name">Your name</label>
      <input id="letter-name" name="name" value={name} onChange={e=>setName(e.target.value)} required maxLength={80} placeholder="Who’s writing?"/>
      <label htmlFor="letter-email">Your email</label>
      <input id="letter-email" name="email" type="email" value={email} onChange={e=>setEmail(e.target.value)} required maxLength={120} placeholder="Where can we write back?"/>
      <label htmlFor="letter-message">Your letter</label>
      <textarea id="letter-message" name="message" value={message} onChange={e=>setMessage(e.target.value)} required rows={7} maxLength={3000} placeholder="Dear Plant a Change, ..."/>
      <button className="button letter-send-button" type="submit">Fold & send your letter <span aria-hidden="true">✉</span></button>
      {prepared && <p className="form-note" role="status">Gmail should open in a new tab with your letter ready. Review it and press Send in Gmail to deliver it.</p>}
      <p className="letter-privacy-note">Your message is prepared in Gmail; this website does not store it.</p>
    </form>
    <aside className="letter-preview" aria-live="polite">
      <div className="preview-topline"><span>PREVIEW · YOUR LETTER</span><span>✿</span></div>
      <div className="preview-paper">
        <p className="handwritten">Dear Plant a Change,</p>
        <p className="preview-message">{message.trim() || "Your lovely words will appear here as you write..."}</p>
        <p className="handwritten preview-signoff">With care,</p>
        <p className="preview-sender">{name.trim() || "Your name"}</p>
      </div>
      <div className="preview-address"><span>TO:</span><strong>{siteConfig.email}</strong></div>
    </aside>
  </div>;
}
