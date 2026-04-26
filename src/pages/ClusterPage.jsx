import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Header from "../components/Header";
import DomainArt from "../components/DomainArt";
import { supabase } from "../lib/supabase";
import { getDomainConfig } from "../lib/domainConfig";
import {
  makeDecisionHref,
  parseBranchLabel,
  slugifyLabel,
  titleFromSlug,
} from "../lib/routeHelpers";

export default function ClusterPage() {
  const { domainSlug, familySlug } = useParams();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const domainTitle = useMemo(() => titleFromSlug(domainSlug), [domainSlug]);
  const familyTitle = useMemo(() => titleFromSlug(familySlug), [familySlug]);
  const domainConfig = useMemo(() => getDomainConfig(domainSlug), [domainSlug]);

  useEffect(() => {
    let active = true;

    async function loadCluster() {
      try {
        setLoading(true);
        setError("");

        const { data, error } = await supabase
          .from("branch_seed_overview")
          .select("seed_id, branch_label, topic_title, slug, sort_order, page_status, published_at")
          .eq("page_status", "published")
          .order("sort_order", { ascending: true });

        if (error) throw error;

        const filtered = (data ?? []).filter((row) => {
          const { domainLabel, familyLabel } = parseBranchLabel(row.branch_label);
          return (
            slugifyLabel(domainLabel) === domainSlug &&
            slugifyLabel(familyLabel) === familySlug
          );
        });

        if (!active) return;
        setRows(filtered);
      } catch (err) {
        if (!active) return;
        setError(err instanceof Error ? err.message : "Failed to load question set.");
      } finally {
        if (active) setLoading(false);
      }
    }

    loadCluster();

    return () => {
      active = false;
    };
  }, [domainSlug, familySlug]);

  return (
    <main className="page-shell">
      <Helmet>
        <title>{`${familyTitle} | ${domainTitle} | LossScope`}</title>
        <meta
          name="description"
          content={`Browse ${familyTitle.toLowerCase()} questions in the ${domainTitle} domain on LossScope.`}
        />
      </Helmet>

      <div className="page-width">
        <Header />

        <nav aria-label="Breadcrumb" className="decision-breadcrumbs cluster-breadcrumbs">
          <span className="decision-breadcrumbs__item">
            <Link to={`/${domainSlug}`} className="decision-breadcrumbs__link">
              {domainTitle}
            </Link>
            <span className="decision-breadcrumbs__sep">→</span>
          </span>

          <span className="decision-breadcrumbs__item">
            <span className="decision-breadcrumbs__link">{familyTitle}</span>
          </span>
        </nav>

        <section className="cluster-hero">
          <DomainArt motif={domainConfig.motif} className="cluster-hero__art" />

          <p className="cluster-hero__eyebrow">Question set</p>

          <h1 className="cluster-hero__title">{familyTitle}</h1>

          <p className="cluster-hero__body">
            Live decision pages in this set. Browse the current questions and move
            into individual pages from here.
          </p>
        </section>

        <section className="cluster-list-section">
          <div className="section-rule">
            <span className="section-rule-label">Live pages</span>
            <span className="section-rule-line" />
          </div>

          {loading ? <p className="section-copy">Loading question set…</p> : null}
          {error ? <p className="section-copy">{error}</p> : null}

          {!loading && !error ? (
            <div className="cluster-list">
              {rows.map((row) => (
                <Link
                  key={row.seed_id}
                  to={makeDecisionHref(row.branch_label, row.slug)}
                  className="cluster-row"
                >
                  <div className="cluster-row__main">
                    <p className="cluster-row__title">{row.topic_title}</p>
                  </div>

                  <div className="cluster-row__arrow">→</div>
                </Link>
              ))}

              {rows.length === 0 ? (
                <p className="section-copy">No published pages in this question set yet.</p>
              ) : null}
            </div>
          ) : null}
        </section>
      </div>
    </main>
  );
}