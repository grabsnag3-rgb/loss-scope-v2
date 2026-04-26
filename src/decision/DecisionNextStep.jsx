import SectionRule from "../components/SectionRule";

export default function DecisionNextStep({ nextStep }) {
  return (
    <section>
      <SectionRule label={nextStep.title || "Next step"} />
      <p className="section-copy">{nextStep.body}</p>
    </section>
  );
}