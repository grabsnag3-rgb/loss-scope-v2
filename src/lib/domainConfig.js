export const DOMAIN_CONFIG = {
  homeowners: {
    key: "homeowners",
    label: "Homeowners",
    motif: "organic-storm",
    accent: "warm-bronze",
    domainIntro: "Browse the live decision families currently published in this domain.",
    clusterIntro:
      "Live decision pages in this branch group. Browse the current answer set and move into individual pages from here.",
    families: {
      "Filing Decision": "When to file, wait, pay directly, or protect claim history.",
      "Claim Estimate Decisions":
        "Estimate timing, scope confidence, and quote comparison decisions.",
      "Claim Process Decisions":
        "How to move through active claims, cleanup, documentation, and insurer timing.",
      "Claim Evidence Decisions":
        "What proof to gather, when it is enough, and how evidence changes the call.",
    },
  },

  auto: {
    key: "auto",
    label: "Auto",
    motif: "directional-route",
    accent: "steel-amber",
    domainIntro: "Browse the live decision families currently published in this domain.",
    clusterIntro:
      "Live decision pages in this branch group. Browse the current answer set and move into individual pages from here.",
    families: {},
  },

  life: {
    key: "life",
    label: "Life",
    motif: "orbit-thread",
    accent: "soft-gold",
    domainIntro: "Browse the live decision families currently published in this domain.",
    clusterIntro:
      "Live decision pages in this branch group. Browse the current answer set and move into individual pages from here.",
    families: {},
  },
};

export function getDomainConfig(domainSlug = "") {
  return (
    DOMAIN_CONFIG[domainSlug] || {
      key: domainSlug,
      label: domainSlug,
      motif: "organic-storm",
      accent: "warm-bronze",
      domainIntro: "Browse the live decision families currently published in this domain.",
      clusterIntro:
        "Live decision pages in this branch group. Browse the current answer set and move into individual pages from here.",
      families: {},
    }
  );
}