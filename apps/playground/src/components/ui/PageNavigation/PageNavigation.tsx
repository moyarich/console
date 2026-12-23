import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { buildPlaygroundPath } from "../../../utils/playgroundRouting";
import type { getAdjacentPages } from "../../../utils/getAdjacentPages";
import "./PageNavigation.css";

export function PageNavigation({ previous, next }: ReturnType<typeof getAdjacentPages>) {
  if (!previous && !next) return null;
  return (
    <nav className="mr-page-navigation" aria-label="Page navigation">
      {previous && (
        <Link className="mr-page-navigation-link mr-page-navigation-previous" rel="prev" to={buildPlaygroundPath(previous.sectionId, previous.pageId)}>
          <ChevronLeft aria-hidden="true" />
          <span><small>Previous page</small><strong>{previous.label}</strong><small>{previous.sectionLabel}</small></span>
        </Link>
      )}
      {next && (
        <Link className="mr-page-navigation-link mr-page-navigation-next" rel="next" to={buildPlaygroundPath(next.sectionId, next.pageId)}>
          <span><small>Next page</small><strong>{next.label}</strong><small>{next.sectionLabel}</small></span>
          <ChevronRight aria-hidden="true" />
        </Link>
      )}
    </nav>
  );
}
