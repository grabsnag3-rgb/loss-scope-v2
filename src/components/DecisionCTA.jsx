import './decision-cta.css';

export default function DecisionCTA({
  variant = 'default',
  vertical,
  pageId,
  sourceSlug,
}) {
  const params = new URLSearchParams();

  if (vertical) params.set('vertical', vertical);
  if (pageId) params.set('page_id', pageId);
  if (sourceSlug) params.set('source', sourceSlug);

  const href = `/share-your-situation${params.toString() ? `?${params.toString()}` : ''}`;

  return (
    <section className={`decision-cta decision-cta--${variant}`}>
      <div className="decision-cta__label">
        Still unsure?
      </div>

      <h2 className="decision-cta__title">
        Have a specific situation?
      </h2>

      <p className="decision-cta__body">
        Share what happened and what decision you&apos;re weighing. We&apos;re using real situations to build better LossScope tools.
      </p>

      <a className="decision-cta__button" href={href}>
        Share your situation
      </a>
    </section>
  );
}