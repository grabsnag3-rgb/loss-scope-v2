import SectionRule from "../components/SectionRule";

export default function DecisionFactors({ factors = [] }) {
  return (
    <section className="decision-factors">
      <SectionRule label="Key factors" />

      <div className="decision-factors__list">
        {factors.map((factor) => (
          <article className="decision-factor" key={factor.label}>
            <h2 className="decision-factor__title">{factor.label}</h2>
            <p className="decision-factor__body">{factor.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}