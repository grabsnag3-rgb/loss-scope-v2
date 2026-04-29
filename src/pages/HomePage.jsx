import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { supabase } from "../lib/supabase";
import HomeSearch from "../components/HomeSearch";

const VERTICALS = [
  {
    key: "homeowners",
    label: "Homeowners",
    description:
      "Claim filing, repair scope, payout, documentation, coverage uncertainty, and settlement decisions.",
  },
  {
    key: "auto",
    label: "Auto",
    description:
      "Filing decisions, deductibles, total loss, repair estimates, liability limits, shops, and coverage tradeoffs.",
  },
  {
    key: "life",
    label: "Life",
    description:
      "Beneficiary claims, policy timing, payout uncertainty, coverage questions, and claim-document decisions.",
  },
  {
    key: "disability",
    label: "Disability",
    description:
      "Short-term and long-term disability decisions, claim timing, benefit gaps, denials, and coverage uncertainty.",
  },
  {
    key: "pet",
    label: "Pet",
    description:
      "Pet insurance buying timing, preexisting-condition risk, claims, plan choices, and coverage tradeoffs.",
  },
  {
    key: "renters",
    label: "Renters",
    description:
      "Personal property claims, landlord overlap, liability, deductibles, replacement cost, and roommate situations.",
  },
  {
    key: "landlord",
    label: "Landlord",
    description:
      "Rental-property claims, tenant damage, fire and smoke losses, habitability, coverage, and repair decisions.",
  },
  {
    key: "umbrella",
    label: "Umbrella",
    description:
      "Liability limits, excess coverage, settlement exposure, umbrella claim timing, and protection decisions.",
  },
];

export default function HomePage() {
  const [rows, setRows] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function fetchAllPublishedRows() {
      const pageSize = 1000;
      let from = 0;
      let allRows = [];

      while (true) {
        const { data, error } = await supabase
          .from("branch_seed_overview")
          .select("branch_key, page_id, page_status")
          .eq("page_status", "published")
          .range(from, from + pageSize - 1);

        if (error) throw error;

        const batch = data ?? [];
        allRows = [...allRows, ...batch];

        if (batch.length < pageSize) break;

        from += pageSize;
      }

      return allRows;
    }

    async function loadHome() {
      try {
        setLoading(true);
        setError("");

        const data = await fetchAllPublishedRows();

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

  const verticalStats = useMemo(() => {
    const stats = new Map();

    for (const vertical of VERTICALS) {
      stats.set(vertical.key, {
        pageCount: 0,
        branchKeys: new Set(),
      });
    }

    for (const row of rows) {
      const branchKey = row.branch_key || "";
      const verticalKey = branchKey.split("_")[0];

      if (!stats.has(verticalKey)) {
        stats.set(verticalKey, {
          pageCount: 0,
          branchKeys: new Set(),
        });
      }

      const item = stats.get(verticalKey);

      if (row.page_id) {
        item.pageCount += 1;
      }

      if (branchKey) {
        item.branchKeys.add(branchKey);
      }
    }

    return stats;
  }, [rows]);

  const verticalCards = useMemo(() => {
    return VERTICALS.map((vertical) => {
      const stats = verticalStats.get(vertical.key);

      return {
        ...vertical,
        pageCount: stats?.pageCount ?? 0,
        branchCount: stats?.branchKeys?.size ?? 0,
      };
    });
  }, [verticalStats]);

  return (
    <main className="page-shell homepage-shell">
      <Helmet>
        <title>LossScope</title>
        <meta
          name="description"
          content="Guided answers for difficult insurance, claim, coverage, payout, and protection decisions."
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

            <div className="home-domain-link home-domain-link--static">
              <div className="home-domain-main">
                <h2 className="home-domain-title">Insurance decision library</h2>
                <p className="home-domain-body">
                  Browse structured decision pages across claims, coverage,
                  payouts, repairs, policy choices, and protection questions.
                </p>
              </div>
            </div>
          </section>

          <section className="home-featured">
            <div className="section-rule">
              <span className="section-rule-label">Live verticals</span>
              <span className="section-rule-line" />
            </div>

            {loading ? <p className="section-copy">Loading verticals…</p> : null}
            {error ? <p className="section-copy">{error}</p> : null}

            {!loading && !error ? (
              <div className="home-vertical-grid">
                {verticalCards.map((vertical) => (
                  <Link
                    key={vertical.key}
                    to={`/${vertical.key}`}
                    className="home-vertical-card"
                  >
                    <div className="home-vertical-card__top">
                      <h3>{vertical.label}</h3>
                      <span>→</span>
                    </div>

                    <p>{vertical.description}</p>

                    <div className="home-vertical-card__meta">
                      <span>{vertical.pageCount.toLocaleString()} pages</span>
                      <span>{vertical.branchCount.toLocaleString()} question sets</span>
                    </div>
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