import Link from "next/link";

const actions = [
  { number: "01", title: "Grow greener spaces", text: "Support tree planting, native plants and healthier outdoor spaces." },
  { number: "02", title: "Waste less", text: "Choose reusable items, repair what you can and recycle thoughtfully." },
  { number: "03", title: "Bring people together", text: "Share ideas and create community projects that make sustainability practical." }
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">✿ A LITTLE CHANGE CAN GROW ✿</p>
            <h1>Let’s make room for a <em>greener</em> tomorrow.</h1>
            <p className="lead">Plant a Change is about turning good intentions into everyday actions that help our communities and our planet thrive.</p>
            <div className="hero-actions">
              <Link className="button" href="/take-action">Explore ways to help <span aria-hidden="true">→</span></Link>
              <Link className="text-link" href="/about">Discover our mission</Link>
            </div>
            <p className="small-note">Start where you are. Every thoughtful step matters. 🌱</p>
          </div>
          <div className="hero-art" role="img" aria-label="Illustration of a young green plant growing from soil">
            <div className="sun"></div><div className="leaf leaf-one"></div><div className="leaf leaf-two"></div>
            <div className="stem"></div><div className="soil"></div>
            <span className="art-caption">Grow change<br/>together.</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <div><p className="eyebrow">OUR APPROACH · ONE STEP AT A TIME</p><h2>Big impact begins with <em>small steps.</em></h2></div>
            <p>Positive environmental change doesn’t have to start big. It starts when people learn, participate and keep going.</p>
          </div>
          <div className="three-cards">
            {actions.map((item) => <article className="info-card" key={item.number}>
              <span className="card-number">{item.number}</span><h3>{item.title}</h3><p>{item.text}</p>
            </article>)}
          </div>
        </div>
      </section>

      <section className="green-band">
        <div className="container band-content">
          <div><p className="eyebrow light">MAKE YOUR NEXT STEP COUNT</p><h2>Change grows when<br/>we grow it together.</h2></div>
          <Link className="button button-light" href="/get-involved">Get involved <span aria-hidden="true">→</span></Link>
        </div>
      </section>
    </>
  );
}
