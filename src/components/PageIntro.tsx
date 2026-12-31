type Props = { eyebrow?: string; title: string; description: string };
export default function PageIntro({ eyebrow = "PLANT A CHANGE", title, description }: Props) {
  return (
    <section className="page-intro">
      <div className="container narrow">
        <p className="eyebrow">✿ {eyebrow} ✿</p>
        <h1>{title}</h1>
        <p className="lead">{description}</p>
      </div>
    </section>
  );
}
