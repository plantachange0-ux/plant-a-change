import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";
import ContactForm from "@/components/ContactForm";
import { siteConfig } from "@/lib/site";
export const metadata: Metadata = { title: "Contact Us", description: "Contact Plant a Change with questions, project ideas and partnership inquiries." };
export default function Contact() {
  return <><PageIntro title="Let’s talk about positive change." description="Have a question, project idea or partnership suggestion? Send us a message." />
    <section className="section"><div className="container contact-grid"><div><p className="eyebrow">GET IN TOUCH</p><h2>We’d love to hear your ideas.</h2><p className="prose">Use the form to prepare an email. Before launch, replace the sample email address with an inbox that your team checks.</p><p><strong>Email</strong><br/><a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></p></div><ContactForm /></div></section></>;
}
