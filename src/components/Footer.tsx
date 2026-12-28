import Link from "next/link";
import { siteConfig } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <Link href="/" className="brand footer-brand"><span className="brand-mark">✿</span><span>Plant a <strong>Change</strong></span></Link>
          <p>Small actions can grow into meaningful change.</p>
        </div>
        <div className="footer-links">
          <Link href="/about">About</Link>
          <Link href="/projects">Projects</Link>
          <Link href="/take-action">Take Action</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <div>
          <p className="footer-label">Say hello</p>
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
        </div>
      </div>
      <div className="container copyright">© {new Date().getFullYear()} Plant a Change. Replace this starter text with your organization's details.</div>
    </footer>
  );
}
