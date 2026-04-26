import SectionRule from "../components/SectionRule";

export default function DecisionException({ exception }) {
  return (
    <section>
      <SectionRule label={exception.title || "Exception"} />
      <p className="section-copy">{exception.body}</p>
    </section>
  );
}