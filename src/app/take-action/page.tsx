import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";
export const metadata: Metadata = { title: "Take Action", description: "Simple everyday actions to support a greener and more sustainable community." };
const tips = ["Carry a reusable water bottle and shopping bag.","Choose walking, cycling or public transportation when practical.","Learn which items your local recycling program accepts.","Plant native flowers or support a local community garden.","Reduce food waste by planning meals and storing food well.","Share reliable environmental information and invite others to participate."];
export default function TakeAction() {
  return <><PageIntro title="Choose one action. Start today." description="You do not need to do everything at once. Pick a realistic step, make it a habit and share what you learn." />
    <section className="section"><div className="container narrow"><div className="action-list">{tips.map((tip, i) => <div className="action-item" key={tip}><span>{String(i+1).padStart(2,"0")}</span><p>{tip}</p></div>)}</div><p className="notice">Local guidance can vary. Check your city or county website for current recycling, planting and conservation recommendations.</p></div></section></>;
}
