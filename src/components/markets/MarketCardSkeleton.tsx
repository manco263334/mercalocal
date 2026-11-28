export function MarketCardSkeleton() {
    return (
        <article className="skeleton-card" aria-hidden="true">
            <div className="skeleton-header">
                <div className="stall-illustration" />
            </div>

            <div className="skeleton-body">
                <div className="skeleton-title" />

                <div className="skeleton-meta-list">
                    <div className="skeleton-meta-row">
                        <span className="skeleton-icon" />
                        <span className="skeleton-line-short" />
                    </div>

                    <div className="skeleton-meta-row">
                        <span className="skeleton-icon" />
                        <span className="skeleton-line-medium" />
                    </div>

                    <div className="skeleton-meta-row">
                        <span className="skeleton-icon" />
                        <span className="skeleton-line-time" />
                    </div>
                </div>
            </div>
        </article>
    );
}