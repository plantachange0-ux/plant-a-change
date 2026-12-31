"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import PageIntro from "@/components/PageIntro";
const projects = [
  { title: "Community planting", text: "Imagine a sunny afternoon with neighbors, native plants and a little patch of earth that gets some love. Community planting can help make room for local wildlife and greener shared spaces.", tag: "GROW", icon: "🌷", color: "pink", number: "01", action: "Explore native plants and local garden groups.", detail: "Start by noticing a shared space that could use care. Learn which plants are native to your area, then ask a local garden group or community organization how to get involved." },
  { title: "Reuse and repair", text: "Before something gets tossed, could it be fixed, shared, swapped or used in a new way? A reuse day or repair table can make that question fun to explore.", tag: "RETHINK", icon: "♻️", color: "peach", number: "02", action: "Try a swap, repair or reuse idea with your community.", detail: "Make a list of items that could be reused, repaired or passed along. You could suggest a book or supply swap, or learn about local repair events." },
  { title: "Greener schools", text: "A school garden, a nature notebook or a student-led waste check can turn the school day into a chance to learn by doing.", tag: "LEARN", icon: "📚", color: "blue", number: "03", action: "Bring a nature-learning idea to your school.", detail: "Choose one small idea to discuss with a teacher, such as a classroom plant journal, a native plant observation corner or a school recycling information poster." }
];
export default function Projects() {
  const [opened,setOpened] = useState<number|null>(null);
  useEffect(()=>{if(opened===null)return;const close=(event:KeyboardEvent)=>{if(event.key==="Escape")setOpened(null);};window.addEventListener("keydown",close);return()=>window.removeEventListener("keydown",close);},[opened]);
  return <>
    <PageIntro eyebrow="PAGES FROM OUR IDEA BOOK" title="Little ideas with room to grow." description="A collection of ways to care for our shared home. Find a page that speaks to you, then make it your own." />
    <section className="section"><div className="container">
      <div className="projects-page-grid">{projects.map((p,i)=><button type="button" className={`projects-page-card ${p.color} projects-page-button`} key={p.title} onClick={()=>setOpened(i)} aria-haspopup="dialog">
        <span className="projects-page-art"><span>{p.icon}</span><small>PLANT A CHANGE · {p.number}</small></span>
        <span className="projects-page-copy"><span className="eyebrow">{p.tag} · PROJECT SPOTLIGHT</span><strong className="projects-page-title">{p.title}</strong><span className="projects-page-description">{p.text}</span><span className="project-next-step"><span>YOUR NEXT LITTLE STEP</span><span>{p.action}</span></span><span className="text-link">Open this scrapbook page ↗</span></span>
      </button>)}</div>
      <div className="projects-bottom-note"><span aria-hidden="true">✿</span><div><h2>Have a project idea of your own?</h2><p>We’d love to hear what you’d like to see growing in your community.</p></div><Link className="button" href="/contact">Share your idea ↗</Link></div>
    </div></section>
    {opened!==null&&<div className="modal-backdrop" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)setOpened(null);}}>
      <section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="project-page-title" onMouseDown={e=>e.stopPropagation()}>
        <button className="modal-close" type="button" onClick={()=>setOpened(null)} aria-label="Close scrapbook page">×</button>
        <p className="eyebrow">SCRAPBOOK PAGE · {projects[opened].tag}</p><div className="modal-art">{projects[opened].icon}</div>
        <h2 id="project-page-title" className="handwritten">{projects[opened].title}</h2>
        <p>{projects[opened].text}</p><h3>A little place to start</h3><p>{projects[opened].detail}</p>
        <Link className="button" href="/get-involved" onClick={()=>setOpened(null)}>Explore ways to get involved ↗</Link>
      </section>
    </div>}
  </>;
}
