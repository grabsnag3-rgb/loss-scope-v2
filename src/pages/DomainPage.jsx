import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Header from "../components/Header";
import DomainArt from "../components/DomainArt";
import { supabase } from "../lib/supabase";
import { getDomainConfig } from "../lib/domainConfig";
import { makeClusterHref, parseBranchLabel, slugifyLabel, titleFromSlug } from "../lib/routeHelpers";

export default function DomainPage() {
  const { domainSlug } = useParams();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const domainTitle = useMemo(() => titleFromSlug(domainSlug), [domainSlug]);
  const domainConfig = useMemo(() => getDomainConfig(domainSlug), [domainSlug]);

  useEffect(() => {
    let active = true;

    async function loadDomain() {
      try {
        setLoading(true);
        setError("");

        const { data, error } = await supabase
          .from("branch_seed_overview")
          .select("branch_label, page_status")
          .eq("page_status", "published");

        if (error) throw error;

        if (!active) return;
        setRows(data ?? []);
      } catch (err) {
        if (!active) return;
        setError(err instanceof Error ? err.message : "Failed to load live domain.");
      } finally {
        if (active) setLoading(false);
      }
    }

    loadDomain();

    return () => {
      active = false;
    };
  }, [domainSlug]);

  const families = useMemo(() => {
    const map = new Map();

    for (const row of rows) {
      const { domainLabel, familyLabel } = parseBranchLabel(row.branch_label);

      if (!domainLabel || !familyLabel) continue;
      if (slugifyLabel(domainLabel) !== domainSlug) continue;

      const key = `${domainLabel}__${familyLabel}`;

      if (!map.has(key)) {
        map.set(key, {
          domainLabel,
          familyLabel,
          href: makeClusterHref(`${domainLabel} → ${familyLabel}`),
          description:
            domainConfig.families[familyLabel] ??
            "Live decision pages grouped into a browsable question set.",
        });
      }
    }

    return Array.from(map.values());
  }, [rows, domainSlug, domainConfig]);

  return (
    <main className="page-shell">
      <Helmet>
        <title>{`${domainTitle} | LossScope`}</title>
        <meta
          name="description"
          content={`Browse live ${domainTitle.toLowerCase()} question sets and decision pages on LossScope.`}
        />
      </Helmet>

      <div className="page-width">
        <Header />

        <section className="domain-hero">
          <DomainArt motif={domainConfig.motif} className="domain-hero__art" />

          <p className="domain-hero__eyebrow">Live domain</p>
          <h1 className="domain-hero__title">{domainTitle}</h1>
          <p className="domain-hero__body">
            Browse the live question sets currently published in this domain.
          </p>
        </section>

        <section className="domain-list-section">
          <div className="section-rule">
            <span className="section-rule-label">Question sets</span>
            <span className="section-rule-line" />
          </div>

          {loading ? <p className="section-copy">Loading live domain…</p> : null}
          {error ? <p className="section-copy">{error}</p> : null}

          {!loading && !error ? (
            <div className="domain-list">
              {families.map((item) => (
                <Link
                  key={`${item.domainLabel}-${item.familyLabel}`}
                  to={item.href}
                  className="domain-row"
                >
                  <div className="domain-row__main">
                    <h2 className="domain-row__title">{item.familyLabel}</h2>
                    <p className="domain-row__body">{item.description}</p>
                  </div>

                  <div className="domain-row__arrow">→</div>
                </Link>
              ))}

              {families.length === 0 ? (
                <p className="section-copy">No live question sets yet.</p>
              ) : null}
            </div>
          ) : null}
        </section>
      </div>
    </main>
  );
}