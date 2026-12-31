type Props = { eyebrow?: string; title: string; description: string };
export default function PageIntro({ eyebrow = "PLANT A CHANGE", title, description }: Props) {
  return (
    <section className="page-intro">
      <div className="container">
        <div className="intro-paper">
          <span className="paper-tape tape-left" aria-hidden="true" />
          <span className="paper-tape tape-right" aria-hidden="true" />
          <span className="intro-stamp handwritten" aria-hidden="true">made with care ✿</span>
          <p className="eyebrow">✿ {eyebrow} ✿</p>
          <h1>{title}</h1>
          <p className="lead">{description}</p>
          <span className="intro-scribble handwritten" aria-hidden="true">a little page from our garden journal</span>
        </div>
      </div>
      <span className="intro-flower intro-flower-one" aria-hidden="true">✿</span>
      <span className="intro-flower intro-flower-two" aria-hidden="true">❀</span>
    </section>
  );
}
