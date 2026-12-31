import Link from "next/link";

const links = [
  ["About", "/about"],
  ["Projects", "/projects"],
  ["Take Action", "/take-action"],
  ["Get Involved", "/get-involved"],
  ["Contact", "/contact"]
];

export default function Header() {
  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <Link href="/" className="brand" aria-label="Plant a Change home">
          <span className="brand-mark" aria-hidden="true">✿</span>
          <span>Plant a <strong>Change</strong></span>
        </Link>
        <nav aria-label="Main navigation">
          {links.map(([label, href]) => (
            <Link key={href} href={href}>{label}</Link>
          ))}
        </nav>
        <Link className="button button-small" href="/get-involved">Join the movement <span aria-hidden="true">↗</span></Link>
      </div>
    </header>
  );
}
