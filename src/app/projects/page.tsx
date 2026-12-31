import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";
export const metadata: Metadata = { title: "Our Projects", description: "A scrapbook of ideas for caring for the places and nature around us." };
const projects = [
  ["Community planting", "Imagine a sunny afternoon with neighbors, native plants and a little patch of earth that gets some love. Community planting can help make room for local wildlife and greener shared spaces.", "GROW"],
  ["Reuse and repair", "Before something gets tossed, could it be fixed, shared, swapped or used in a new way? A reuse day or repair table can make that question fun to explore.", "RETHINK"],
  ["Greener schools", "A school garden, a nature notebook or a student-led waste check can turn the school day into a chance to learn by doing.", "LEARN"]
];
export default function Projects() {
  return <><PageIntro eyebrow="PAGES FROM OUR IDEA BOOK" title="Little ideas with room to grow." description="Here are a few project ideas we keep coming back to. Think of them as the first sketches in a notebook—not finished stories." />
    <section className="section"><div className="container"><div className="three-cards">{projects.map(([title, text, tag], i) => <article className="project-card" key={title}><div className={`project-art art-${i+1}`}><span>{tag}</span></div><div className="project-copy"><p className="eyebrow">AN IDEA TO EXPLORE · 0{i+1}</p><h2>{title}</h2><p>{text}</p></div></article>)}</div><p className="notice"><strong>A little note:</strong> These are ideas for future or community-led activities, not a list of completed Plant a Change projects. Any real event details or results should be added only once they’re confirmed.</p></div></section></>;
}
