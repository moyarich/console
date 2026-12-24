import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { buildPlaygroundPath } from "../../../utils/playgroundRouting";
import type { getAdjacentPages } from "../../../utils/getAdjacentPages";
import "./PageNavigation.css";

export function PageNavigation({
  previous,
  next,
}: ReturnType<typeof getAdjacentPages>) {
  if (!previous && !next) return null;

  return (
    <nav className="mr-page-navigation" aria-label="Page navigation">
      {previous && (
        <Link
          className="mr-page-navigation-link mr-page-navigation-previous"
          rel="prev"
          to={buildPlaygroundPath(previous.sectionId, previous.pageId)}
        >
          <ChevronLeft className="mr-page-navigation-icon" aria-hidden="true" />
          <span className="mr-page-navigation-content">
            <small className="mr-page-navigation-label">Previous page</small>
            <strong className="mr-page-navigation-title">{previous.label}</strong>
            <small className="mr-page-navigation-section">{previous.sectionLabel}</small>
          </span>
        </Link>
      )}
      {next && (
        <Link
          className="mr-page-navigation-link mr-page-navigation-next"
          rel="next"
          to={buildPlaygroundPath(next.sectionId, next.pageId)}
        >
          <span className="mr-page-navigation-content">
            <small className="mr-page-navigation-label">Next page</small>
            <strong className="mr-page-navigation-title">{next.label}</strong>
            <small className="mr-page-navigation-section">{next.sectionLabel}</small>
          </span>
          <ChevronRight className="mr-page-navigation-icon" aria-hidden="true" />
        </Link>
      )}
    </nav>
  );
}
