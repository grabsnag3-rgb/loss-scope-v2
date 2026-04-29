import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Header from "../components/Header";
import "./share-situation.css";

export default function ShareSituationPage() {
  const [searchParams] = useSearchParams();
  const [submitted, setSubmitted] = useState(false);

  const initialVertical = useMemo(() => {
    return searchParams.get("vertical") || "";
  }, [searchParams]);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <main className="page-shell">
      <Helmet>
        <title>Share your situation | LossScope</title>
        <meta
          name="description"
          content="Share the insurance, claim, coverage, payout, repair, or policy decision you are trying to sort through."
        />
      </Helmet>

      <div className="page-width">
        <Header />

        <section className="share-situation-hero">
          <div className="section-label">Share your situation</div>

          <h1>Tell us what you&apos;re trying to decide.</h1>

          <p>
            LossScope is building better decision tools for insurance and damage
            situations. Share what happened, what feels unclear, and what kind
            of claim or coverage issue you&apos;re facing.
          </p>
        </section>

        {submitted ? (
          <section className="share-situation-success">
            <div className="section-label">Received</div>
            <h2>Thanks — this helps shape LossScope.</h2>
            <p>
              We cannot give individual legal, insurance, or professional advice,
              but real situations help us build clearer examples, checklists, and
              decision tools.
            </p>
          </section>
        ) : (
          <form className="share-situation-form" onSubmit={handleSubmit}>
            <label>
              <span>Insurance type</span>
              <select name="vertical" defaultValue={initialVertical}>
                <option value="">Choose one</option>
                <option value="homeowners">Homeowners</option>
                <option value="auto">Auto</option>
                <option value="life">Life</option>
                <option value="disability">Disability</option>
                <option value="pet">Pet</option>
                <option value="renters">Renters</option>
                <option value="landlord">Landlord</option>
                <option value="umbrella">Umbrella</option>
              </select>
            </label>

            <label>
              <span>What happened?</span>
              <textarea
                name="situation"
                rows="5"
                placeholder="Example: The insurer approved only part of the repair, but the contractor says more work may be needed."
              />
            </label>

            <label>
              <span>What are you trying to decide?</span>
              <textarea
                name="decision_question"
                rows="4"
                placeholder="Example: I am trying to decide whether to accept the payout, push back, or pay the difference myself."
              />
            </label>

            <label>
              <span>Approximate dollar amount, optional</span>
              <input
                name="approximate_amount"
                placeholder="Example: $1,500 repair / $1,000 deductible"
              />
            </label>

            <label>
              <span>Have you already filed?</span>
              <select name="filed_status" defaultValue="">
                <option value="">Choose one</option>
                <option value="not_yet">Not yet</option>
                <option value="filed">Yes, already filed</option>
                <option value="unsure">Not sure</option>
              </select>
            </label>

            <label>
              <span>Email, optional</span>
              <input
                name="email"
                type="email"
                placeholder="you@example.com"
              />
            </label>

            <button type="submit">Submit situation</button>
          </form>
        )}

        <p className="share-situation-disclaimer">
          LossScope does not provide legal, insurance, or professional claims
          advice. Submissions may be used to improve future tools, examples, and
          decision guides.
        </p>
      </div>
    </main>
  );
}