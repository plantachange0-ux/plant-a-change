import type { Metadata } from "next";
import Link from "next/link";
import PageIntro from "@/components/PageIntro";
export const metadata: Metadata = { title: "Our Projects", description: "Explore ways to care for the places and nature around us." };
const projects = [
  { title: "Community planting", text: "Imagine a sunny afternoon with neighbors, native plants and a little patch of earth that gets some love. Community planting can help make room for local wildlife and greener shared spaces.", tag: "GROW", icon: "🌷", color: "pink", number: "01", action: "Explore native plants and local garden groups." },
  { title: "Reuse and repair", text: "Before something gets tossed, could it be fixed, shared, swapped or used in a new way? A reuse day or repair table can make that question fun to explore.", tag: "RETHINK", icon: "♻️", color: "peach", number: "02", action: "Try a swap, repair or reuse idea with your community." },
  { title: "Greener schools", text: "A school garden, a nature notebook or a student-led waste check can turn the school day into a chance to learn by doing.", tag: "LEARN", icon: "📚", color: "blue", number: "03", action: "Bring a nature-learning idea to your school." }
];
export default function Projects() {
  return <><PageIntro eyebrow="PAGES FROM OUR IDEA BOOK" title="Little ideas with room to grow." description="A collection of ways to care for our shared home. Find a page that speaks to you, then make it your own." />
    <section className="section"><div className="container"><div className="projects-page-grid">{projects.map((p) => <article className={`projects-page-card ${p.color}`} key={p.title}><div className="projects-page-art"><span>{p.icon}</span><small>PLANT A CHANGE · {p.number}</small></div><div className="projects-page-copy"><p className="eyebrow">{p.tag} · PROJECT SPOTLIGHT</p><h2>{p.title}</h2><p>{p.text}</p><div className="project-next-step"><span>YOUR NEXT LITTLE STEP</span><p>{p.action}</p></div><Link className="text-link" href="/get-involved">Explore ways to join in ↗</Link></div></article>)}</div><div className="projects-bottom-note"><span aria-hidden="true">✿</span><div><h2>Have a project idea of your own?</h2><p>We’d love to hear what you’d like to see growing in your community.</p></div><Link className="button" href="/contact">Share your idea ↗</Link></div></div></section></>;
}
