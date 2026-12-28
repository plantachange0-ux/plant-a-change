import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";
export const metadata: Metadata = { title: "About Us", description: "Learn about the Plant a Change mission and approach to practical community sustainability." };
export default function About() {
  return <><PageIntro title="A healthier planet starts with us." description="Plant a Change is a community-minded initiative encouraging people to take practical, positive steps toward a more sustainable future." />
    <section className="section"><div className="container content-grid"><div><p className="eyebrow">WHY WE EXIST</p><h2>Make sustainability feel <em>possible.</em></h2></div><div className="prose"><p>Environmental challenges can feel enormous. Our belief is that learning, local action and shared responsibility can help turn concern into progress.</p><p>We want to make it easier for individuals, families, schools and community groups to discover useful actions, take part in projects and inspire others.</p><h3>Our vision</h3><p>Communities where caring for the environment is part of everyday life.</p><h3>Our values</h3><ul><li>Practical action over empty promises.</li><li>Learning, openness and collaboration.</li><li>Respect for nature and for one another.</li></ul></div></div></section></>;
}
