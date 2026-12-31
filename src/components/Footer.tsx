import Link from "next/link";
import { siteConfig } from "@/lib/site";
export default function Footer() {
 return <footer className="site-footer"><div className="forest-silhouette" aria-hidden="true">🌲　🌳　🌲　🌳　🌲　🌳</div>
 <div className="container footer-grid"><div><Link href="/" className="brand footer-brand"><span className="brand-mark">🌱</span><span>Plant a <strong>Change</strong></span></Link><p>For the curious, the hopeful, the muddy-handed and everyone still learning. Little by little, we can care for the place we call home.</p></div>
 <div><p className="footer-label">A few more pages to flip through</p><div className="footer-links"><Link href="/">Home</Link><Link href="/about">Our mission</Link><Link href="/projects">Projects</Link><Link href="/take-action">Take action</Link><Link href="/get-involved">Get involved</Link><Link href="/contact">Contact</Link></div></div>
 <div><p className="footer-label">Leave a note in our mailbox</p><a href={"mailto:"+siteConfig.email}>{siteConfig.email}</a><p className="footer-note">Thanks for being here. Take good care. ✿</p></div></div>
 <div className="container copyright">© {new Date().getFullYear()} Plant a Change · A little love for our shared home.</div></footer>;
}
