import Link from "next/link";
const links = [["Home","/"],["About","/about"],["Projects","/projects"],["Take Action","/take-action"],["Get Involved","/get-involved"],["Contact","/contact"]];
export default function Header() {
 return <header className="site-header"><div className="container nav-wrap">
  <Link href="/" className="brand" aria-label="Plant a Change home"><span className="brand-mark" aria-hidden="true">🌱</span><span>Plant a <strong>Change</strong><small className="brand-note"> little by little</small></span></Link>
  <nav aria-label="Main navigation">{links.map(([label,href],i)=><Link className={"nav-tab tab-"+i} key={href} href={href}>{label}</Link>)}</nav>
  <Link className="button button-small header-cta" href="/get-involved">Come grow with us ↗</Link>
 </div></header>;
}
