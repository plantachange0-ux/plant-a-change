import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";
import ContactForm from "@/components/ContactForm";
import { siteConfig } from "@/lib/site";
export const metadata: Metadata = { title: "Contact Us", description: "Send Plant a Change a note, question or project idea." };
export default function Contact() {
 return <><PageIntro title="Send us a letter." description="Have a question, a hopeful idea or simply want to say hello? We’d love to hear from you." />
 <section className="section"><div className="container contact-grid"><div className="letter-side"><div className="letter-stamp">✿</div><p className="eyebrow">A NOTE FROM YOU</p><h2>Every good idea starts with a hello.</h2><p className="prose">Write us a little note. Your email app will open with your message ready to send.</p><p><strong>Our email</strong><br/><a href={"mailto:"+siteConfig.email}>{siteConfig.email}</a></p><div className="envelope-art" aria-hidden="true">💌</div></div><ContactForm /></div></section></>;
}
