import DecisionWatermark from "./DecisionWatermark";

export default function DecisionHero({ hero }) {
  return (
    <section className="decision-hero">
      <div className="decision-hero__topline" />

      <div className="decision-hero__field">
        <DecisionWatermark />

        <div className="decision-hero__question-wrap">
          <div className="decision-hero__question-support-line" />
          <p className="decision-hero__eyebrow">Current question</p>
          <h1 className="decision-hero__title">{hero.question}</h1>
        </div>
      </div>
    </section>
  );
}