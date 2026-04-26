import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { supabase } from "../lib/supabase";
import { makeClusterHref, parseBranchLabel } from "../lib/routeHelpers";
import HomeSearch from "../components/HomeSearch";

export default function HomePage() {
  const [rows, setRows] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function loadHome() {
      try {
        setLoading(true);
        setError("");

        const { data, error } = await supabase
          .from("branch_seed_overview")
          .select("branch_label, page_status, published_at")
          .eq("page_status", "published");

        if (error) throw error;
        if (!active) return;

        setRows(data ?? []);
      } catch (err) {
        if (!active) return;
        setError(err instanceof Error ? err.message : "Failed to load homepage.");
      } finally {
        if (active) setLoading(false);
      }
    }

    loadHome();

    return () => {
      active = false;
    };
  }, []);

  const families = useMemo(() => {
    const map = new Map();

    for (const row of rows) {
      const { domainLabel, familyLabel } = parseBranchLabel(row.branch_label);

      if (!domainLabel || !familyLabel) continue;

      const key = `${domainLabel}__${familyLabel}`;

      if (!map.has(key)) {
        map.set(key, {
          domainLabel,
          familyLabel,
          branchLabel: `${domainLabel} → ${familyLabel}`,
        });
      }
    }

    return Array.from(map.values());
  }, [rows]);

  const homeownersFamilies = families.filter((item) => item.domainLabel === "Homeowners");

  return (
    <main className="page-shell homepage-shell">
      <Helmet>
        <title>LossScope</title>
        <meta
          name="description"
          content="Guided answers for high-friction insurance questions."
        />
      </Helmet>

      <div className="page-width">
        <div className="home-stack">
          <section className="home-hero">
            <div className="home-hero-art home-axis-x" />
            <div className="home-hero-art home-axis-core" />
            <div className="home-hero-art home-lower-tail" />
            <div className="home-hero-art home-lower-glow" />

            <div className="home-brand-slab">
              <div className="home-brand-slab-inner">
                <div className="home-brand-slab__copy">
                  <div className="home-brand-name">LossScope</div>
                </div>
              </div>
            </div>

            <img
              src="/home-hero-art.png"
              alt=""
              aria-hidden="true"
              className="home-hero__pixel-art"
            />
          </section>

          <HomeSearch />

          <section className="home-live-domain">
            <div className="section-rule">
              <span className="section-rule-label">
                Guided answers for difficult insurance decisions.
              </span>
              <span className="section-rule-line" />
            </div>

            <Link to="/homeowners/filing-decision" className="home-domain-link">
              <div className="home-domain-main">
                <h2 className="home-domain-title">Homeowners</h2>
                <p className="home-domain-body">
                  Browse live question sets and decision pages in the current homeowners
                  guidance system.
                </p>
              </div>

              <div className="home-domain-arrow">→</div>
            </Link>
          </section>

          <section className="home-featured">
            <div className="section-rule">
              <span className="section-rule-label">
                Guided answers for high-friction insurance questions.
              </span>
              <span className="section-rule-line" />
            </div>

            {loading ? <p className="section-copy">Loading question sets…</p> : null}
            {error ? <p className="section-copy">{error}</p> : null}

            {!loading && !error ? (
              <div className="home-featured-list">
                {homeownersFamilies.map((item) => (
                  <Link
                    key={`${item.domainLabel}-${item.familyLabel}`}
                    to={makeClusterHref(item.branchLabel)}
                    className="home-featured-row"
                  >
                    <span className="home-featured-text">{item.familyLabel}</span>
                    <span className="home-featured-arrow">→</span>
                  </Link>
                ))}

                <div className="home-social">
                  <a
                    href="https://x.com/LossScope"
                    target="_blank"
                    rel="noreferrer"
                    className="site-social-link"
                  >
                    Follow on X
                  </a>
                </div>
              </div>
            ) : null}
          </section>
        </div>
      </div>
    </main>
  );
}