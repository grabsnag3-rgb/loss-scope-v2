import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Header from "../components/Header";
import DomainArt from "../components/DomainArt";
import { supabase } from "../lib/supabase";
import { getDomainConfig } from "../lib/domainConfig";
import {
  makeClusterHref,
  parseBranchLabel,
  titleFromSlug,
} from "../lib/routeHelpers";

function cleanFamilyLabel(label) {
  return String(label || "")
    .replace(/\bOr\b/g, "or")
    .replace(/\bAnd\b/g, "and")
    .replace(/\bVs\b/g, "vs")
    .replace(/\s+/g, " ")
    .trim();
}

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
          .select("branch_key, branch_label, page_id, page_status")
          .eq("page_status", "published")
          .ilike("branch_key", `${domainSlug}_%`);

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

      if (!domainLabel || !familyLabel || !row.branch_key) continue;

      if (!map.has(row.branch_key)) {
        const displayFamilyLabel = cleanFamilyLabel(familyLabel);

        map.set(row.branch_key, {
          branchKey: row.branch_key,
          domainLabel,
          familyLabel: displayFamilyLabel,
          href: makeClusterHref(`${domainLabel} → ${familyLabel}`),
          pageCount: 0,
          description:
            domainConfig.families?.[familyLabel] ??
            domainConfig.families?.[displayFamilyLabel] ??
            "Browse decision pages in this question set and choose the situation closest to yours.",
        });
      }

      if (row.page_id) {
        map.get(row.branch_key).pageCount += 1;
      }
    }

    return Array.from(map.values()).sort((a, b) =>
      a.familyLabel.localeCompare(b.familyLabel)
    );
  }, [rows, domainConfig]);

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
            Browse decision sets for {domainTitle.toLowerCase()} claims,
            coverage questions, payouts, policy choices, and practical next
            steps.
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
                  key={item.branchKey}
                  to={item.href}
                  className="domain-row"
                >
                  <div className="domain-row__main">
                    <h2 className="domain-row__title">{item.familyLabel}</h2>
                    <p className="domain-row__body">{item.description}</p>

                    <p className="domain-row__meta">
                      {item.pageCount.toLocaleString()} live pages
                    </p>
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