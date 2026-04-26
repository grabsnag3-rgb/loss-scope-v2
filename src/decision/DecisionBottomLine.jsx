import InsetPlane from "../components/InsetPlane";

export default function DecisionBottomLine({ bottomLine }) {
  return (
    <section>
      <InsetPlane>
        <div style={{ position: "relative", padding: "18px 18px 18px" }}>
          <p
            className="eyebrow"
            style={{
              marginBottom: "12px",
              color: "var(--text-secondary)",
            }}
          >
            Bottom line
          </p>

<p
  style={{
    margin: 0,
    fontFamily: "var(--font-sans)",
    fontWeight: 700,
    fontSize: "clamp(1.55rem, 6vw, 2.4rem)",
    lineHeight: 1.0,
    letterSpacing: "-0.04em",
    color: "var(--text-primary)",
  }}
>
  {bottomLine}
</p>
        </div>
      </InsetPlane>
    </section>
  );
}