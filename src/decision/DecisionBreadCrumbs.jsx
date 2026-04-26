import { Link } from "react-router-dom";

export default function DecisionBreadcrumbs({ crumbs = [] }) {
  const visibleCrumbs = crumbs.slice(0, 2);

  return (
    <nav aria-label="Breadcrumb" className="decision-breadcrumbs">
      {visibleCrumbs.map((crumb, index) => {
        const isLast = index === visibleCrumbs.length - 1;

        return (
          <span key={`${crumb.label}-${index}`} className="decision-breadcrumbs__item">
            <Link to={crumb.href} className="decision-breadcrumbs__link">
              {crumb.label}
            </Link>

            {!isLast ? <span className="decision-breadcrumbs__sep">→</span> : null}
          </span>
        );
      })}
    </nav>
  );
}