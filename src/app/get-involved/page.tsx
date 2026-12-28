import type { Metadata } from "next";
import Link from "next/link";
import PageIntro from "@/components/PageIntro";
import { siteConfig } from "@/lib/site";
export const metadata: Metadata = { title: "Get Involved", description: "Find ways to volunteer, collaborate and support the Plant a Change community." };
export default function GetInvolved() {
  return <><PageIntro title="There’s a place for you here." description="Share an idea, help with a community activity or invite your school or organization to take part." />
    <section className="section"><div className="container three-cards">
      <article className="info-card"><span className="card-number">01</span><h2>Volunteer</h2><p>Offer your time and skills for a local environmental activity.</p></article>
      <article className="info-card"><span className="card-number">02</span><h2>Partner</h2><p>Connect a school, community group or organization with a shared goal.</p></article>
      <article className="info-card"><span className="card-number">03</span><h2>Share an idea</h2><p>Tell us about a project that could make your neighborhood greener.</p></article>
    </div><div className="container center-cta"><p>Ready to start a conversation?</p><Link className="button" href="/contact">Contact Plant a Change</Link></div></section></>;
}
