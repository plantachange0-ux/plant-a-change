import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";
export const metadata: Metadata = { title: "Our Projects", description: "Explore community sustainability project ideas from Plant a Change." };
const projects = [
  ["Community planting", "Bring neighbors together to plant native trees, flowers and pollinator-friendly spaces.", "GROW"],
  ["Reuse and recycle", "Make waste reduction easier through reuse drives, repair events and recycling education.", "RETHINK"],
  ["Greener schools", "Help students explore gardening, conservation and practical sustainability at school.", "LEARN"]
];
export default function Projects() {
  return <><PageIntro title="Good ideas. Growing impact." description="Explore project themes that can help communities care for local places and build sustainable habits." />
    <section className="section"><div className="container"><div className="three-cards">{projects.map(([title, text, tag], i) => <article className="project-card" key={title}><div className={`project-art art-${i+1}`}><span>{tag}</span></div><div className="project-copy"><p className="eyebrow">PROJECT IDEA</p><h2>{title}</h2><p>{text}</p></div></article>)}</div><p className="notice"><strong>Important:</strong> These are starter project themes, not claims that activities have already taken place. Replace them with verified projects, dates, locations and results before publishing.</p></div></section></>;
}
