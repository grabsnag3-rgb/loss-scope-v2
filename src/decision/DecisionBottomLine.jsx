import InsetPlane from "../components/InsetPlane";

export default function DecisionBottomLine({ bottomLine }) {
  return (
    <section className="decision-bottom-line">
      <InsetPlane>
        <div className="decision-bottom-line__inner">
          <p className="decision-bottom-line__eyebrow">Bottom line</p>

          <p className="decision-bottom-line__text">{bottomLine}</p>
        </div>
      </InsetPlane>
    </section>
  );
}