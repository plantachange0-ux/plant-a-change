"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import PageIntro from "@/components/PageIntro";

const projects = [
  {
    title: "Grow a garden together",
    text: "A shared garden can become a place to notice nature, care for soil and learn how plants support the world around us.",
    tag: "GROW TOGETHER",
    icon: "🌱",
    color: "pink",
    number: "01",
    action: "Explore native plants and community garden groups.",
    detail: "Start with curiosity: find out which plants are native to your area, learn what healthy soil needs and ask a local garden group or community organization about beginner-friendly ways to help. A small container garden or pollinator-friendly patch can be a starting point too."
  },
  {
    title: "Help young people learn",
    text: "Bring nature into everyday learning with hands-on ideas about food, farming, wildlife and the journey from seed to plate.",
    tag: "LEARN BY DOING",
    icon: "📚",
    color: "peach",
    number: "02",
    action: "Share a nature-learning idea with a teacher or youth group.",
    detail: "Try a seed journal, a plant observation challenge, a food-growing poster or a short presentation about how soil and pollinators help ecosystems. Invite a teacher or youth leader to help choose an activity that fits the group."
  },
  {
    title: "Connect the community",
    text: "Make room for neighbors, students and local groups to learn from one another and care for shared spaces.",
    tag: "MAKE CONNECTIONS",
    icon: "🤝",
    color: "blue",
    number: "03",
    action: "Find a local group or plan a small community activity.",
    detail: "Community change can begin with listening. Ask what your neighborhood needs, look for a local cleanup or garden group, or organize a book-and-supply swap. For school or public-space activities, get permission and guidance from the adults responsible for the space."
  }
];

export default function Projects() {
  const [opened, setOpened] = useState<number | null>(null);
  useEffect(() => {
    if (opened === null) return;
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") setOpened(null); };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [opened]);

  return <>
    <PageIntro
      eyebrow="OUR PROJECTS · IDEAS THAT CAN GROW"
      title="Three ways to plant a change."
      description="Explore the big ideas behind Plant a Change: growing greener spaces, helping young people learn and bringing communities together. Every project starts with a thoughtful first step."
    />
    <section className="section projects-inspiration">
      <div className="container">
        <div className="projects-intro-note">
          <span className="projects-intro-stamp">OUR IDEA BOOK</span>
          <div>
            <p className="eyebrow">A SHARED MISSION</p>
            <h2>Small seeds. Shared knowledge. Stronger communities.</h2>
            <p>We believe caring for the environment is something people can learn and do together. Pick a chapter to explore practical ways to get started.</p>
          </div>
        </div>
        <div className="projects-page-grid">
          {projects.map((project, index) => (
            <button
              type="button"
              className={`projects-page-card ${project.color} projects-page-button`}
              key={project.title}
              onClick={() => setOpened(index)}
              aria-haspopup="dialog"
            >
              <span className="projects-page-art">
                <span>{project.icon}</span>
                <small>PLANT A CHANGE · {project.number}</small>
              </span>
              <span className="projects-page-copy">
                <span className="eyebrow">{project.number} · {project.tag}</span>
                <strong className="projects-page-title">{project.title}</strong>
                <span className="projects-page-description">{project.text}</span>
                <span className="project-next-step">
                  <span>YOUR NEXT LITTLE STEP</span>
                  <span>{project.action}</span>
                </span>
                <span className="text-link">Open this scrapbook page ↗</span>
              </span>
            </button>
          ))}
        </div>
        <div className="projects-bottom-note">
          <span aria-hidden="true">✿</span>
          <div>
            <h2>Have a project idea of your own?</h2>
            <p>We’d love to hear what you’d like to see growing in your community.</p>
          </div>
          <Link className="button" href="/contact">Share your idea ↗</Link>
        </div>
      </div>
    </section>
    {opened !== null && (
      <div className="modal-backdrop" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) setOpened(null); }}>
        <section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="project-page-title" onMouseDown={event => event.stopPropagation()}>
          <button className="modal-close" type="button" onClick={() => setOpened(null)} aria-label="Close scrapbook page">×</button>
          <p className="eyebrow">SCRAPBOOK PAGE · {projects[opened].tag}</p>
          <div className="modal-art">{projects[opened].icon}</div>
          <h2 id="project-page-title" className="handwritten">{projects[opened].title}</h2>
          <p>{projects[opened].text}</p>
          <h3>A little place to start</h3>
          <p>{projects[opened].detail}</p>
          <Link className="button" href="/get-involved" onClick={() => setOpened(null)}>Explore ways to get involved ↗</Link>
        </section>
      </div>
    )}
  </>;
}
