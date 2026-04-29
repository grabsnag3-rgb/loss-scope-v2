import SectionRule from "../components/SectionRule";

export default function DecisionNextStep({ nextStep }) {
  if (!nextStep?.body) return null;

  return (
    <section className="decision-guidance decision-next-step">
      <SectionRule label="Next step" />

      <article className="decision-guidance__card">
        {nextStep.title ? (
          <h2 className="decision-guidance__title">{nextStep.title}</h2>
        ) : null}

        <p className="decision-guidance__body">{nextStep.body}</p>
      </article>
    </section>
  );
}