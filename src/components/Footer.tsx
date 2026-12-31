import Link from "next/link";
import { siteConfig } from "@/lib/site";
export default function Footer() {
 return <footer className="site-footer"><div className="forest-silhouette" aria-hidden="true">🌲　🌳　🌲　🌳　🌲　🌳</div>
 <div className="container footer-grid"><div><Link href="/" className="brand footer-brand"><span className="brand-mark">🌱</span><span>Plant a <strong>Change</strong></span></Link><p>Little seeds. Thoughtful actions. A greener tomorrow.</p></div>
 <div className="footer-links"><Link href="/">Home</Link><Link href="/about">Our mission</Link><Link href="/projects">Projects</Link><Link href="/take-action">Take action</Link><Link href="/get-involved">Get involved</Link><Link href="/contact">Contact</Link></div>
 <div><p className="footer-label">Send a little hello</p><a href={"mailto:"+siteConfig.email}>{siteConfig.email}</a><p className="footer-note">Growing change, one small step at a time. ✿</p></div></div>
 <div className="container copyright">© {new Date().getFullYear()} Plant a Change · Made with care for our planet.</div></footer>;
}
