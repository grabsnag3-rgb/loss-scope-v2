import SectionRule from "../components/SectionRule";

export default function DecisionChanges({ items = [] }) {
  return (
    <section className="decision-changes">
      <SectionRule label="What changes the answer" />

      <ul className="list-reset decision-changes__list">
        {items.map((item) => (
          <li key={item} className="decision-changes__item">
            <div className="decision-changes__row">
              <span className="decision-changes__marker" aria-hidden="true" />
              <span className="decision-changes__text">{item}</span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}