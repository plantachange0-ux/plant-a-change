import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";
export const metadata: Metadata = { title: "Take Action", description: "Small, realistic ideas for caring for the planet in everyday life." };
const tips = ["Take a reusable bottle or bag when you head out. One less disposable thing to remember!","If it works for your trip, walk, bike, carpool or try public transportation.","Check your local recycling rules before tossing something in the bin. Every town can be a little different.","Try growing a native plant or find out what grows well in your neighborhood.","Use what you already have in the fridge before buying more food. Future-you might thank you.","Share one useful thing you learned about nature with someone who might enjoy it."];
export default function TakeAction() {
  return <><PageIntro eyebrow="YOUR LITTLE FIELD GUIDE" title="You don’t have to do it all." description="Really. Pick one small thing that fits your day. If it sticks, lovely. If you learn something along the way, that counts too." />
    <section className="section"><div className="container narrow"><div className="action-list"><p className="handwritten">A few ideas to tuck into your pocket… ✿</p>{tips.map((tip, i) => <div className="action-item" key={tip}><span>{String(i+1).padStart(2,"0")}</span><p>{tip}</p></div>)}</div><p className="notice">A quick reminder: local recycling, planting and conservation guidance can differ. Your city or county website is the best place to check what’s right nearby.</p></div></section></>;
}
