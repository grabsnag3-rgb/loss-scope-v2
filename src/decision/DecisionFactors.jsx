import SectionRule from "../components/SectionRule";

export default function DecisionFactors({ factors = [] }) {
  return (
    <section>
      <SectionRule label="Key factors" />

      <div>
        {factors.map((factor, index) => (
          <div
            key={factor.label}
            style={{
              paddingTop: index === 0 ? 0 : "18px",
              marginTop: index === 0 ? 0 : "18px",
              borderTop:
                index === 0 ? "none" : "1px solid var(--line-soft)",
            }}
          >
            <h2
              style={{
                margin: 0,
                fontSize: "15px",
                lineHeight: 1.4,
                fontWeight: 600,
                color: "var(--text-primary)",
              }}
            >
              {factor.label}
            </h2>

            <p className="section-copy" style={{ marginTop: "10px" }}>
              {factor.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}