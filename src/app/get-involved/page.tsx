import type { Metadata } from "next";
import Link from "next/link";
import PageIntro from "@/components/PageIntro";
export const metadata: Metadata = { title: "Get Involved", description: "Bring an idea, a little time or a whole lot of curiosity to Plant a Change." };
export default function GetInvolved() {
  return <><PageIntro eyebrow="COME BE PART OF IT" title="There’s room at this little table." description="Maybe you have an idea. Maybe you have an hour to spare. Maybe you’re just curious. All good places to start." />
    <section className="section"><div className="container three-cards">
      <article className="info-card"><span className="card-number">01</span><p className="eyebrow">IF YOU HAVE A LITTLE TIME</p><h2>Volunteer</h2><p>Help with a local environmental activity, lend a practical skill or simply be an extra pair of hands.</p></article>
      <article className="info-card"><span className="card-number">02</span><p className="eyebrow">IF YOU KNOW A GOOD GROUP</p><h2>Connect</h2><p>Introduce us to a school, neighborhood group or organization that cares about the same things.</p></article>
      <article className="info-card"><span className="card-number">03</span><p className="eyebrow">IF AN IDEA IS BUZZING AROUND</p><h2>Share it</h2><p>Tell us what you wish your community could try. Half-formed ideas are welcome, too.</p></article>
    </div><div className="container center-cta"><p className="handwritten">No big speech needed. Just say hello. ✿</p><Link className="button" href="/contact">Write us a little note</Link></div></section></>;
}
