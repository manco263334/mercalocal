"use client";

interface PaginationControlsProps {
    hasMore: boolean;
    onNext: () => void;
    hasPrevious?: boolean;
    onPrevious?: () => void;
    isLoading?: boolean;
    currentPage?: number;
    nextLabel?: string;
    previousLabel?: string;
}

export function PaginationControls({
    hasMore,
    onNext,
    hasPrevious = false,
    onPrevious,
    isLoading = false,
    currentPage,
    nextLabel = "Siguiente",
    previousLabel = "Anterior",
}: PaginationControlsProps) {
    if (!hasMore && !hasPrevious) return null;

    return (
        <nav className="pagination-container" aria-label="Paginación">
            {onPrevious && (
                <button
                    type="button"
                    className="pagination-button"
                    onClick={onPrevious}
                    disabled={!hasPrevious || isLoading}
                >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M15 18l-6-6 6-6" />
                    </svg>
                    <span>{previousLabel}</span>
                </button>
            )}

            {currentPage !== undefined && (
                <span className="pagination-page-indicator">
                    Página {currentPage}
                </span>
            )}

            <button
                type="button"
                className="pagination-button pagination-primary"
                onClick={onNext}
                disabled={!hasMore || isLoading}
            >
                <span>{isLoading ? "Cargando..." : nextLabel}</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 18l6-6-6-6" />
                </svg>
            </button>
        </nav>
    );
}