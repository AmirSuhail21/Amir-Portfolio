
"use client";

import { useState, type ReactNode } from "react";

type Props = {
  children: ReactNode[];
  initialVisibleProjects: number;
  showMoreProjects: boolean;
};

export default function ProjectsShowMore({
  children,
  initialVisibleProjects,
  showMoreProjects,
}: Props) {
  const [showAll, setShowAll] = useState(!showMoreProjects);

  const visibleProjects = showAll
    ? children
    : children.slice(0, initialVisibleProjects);

  const hasMore =
    showMoreProjects &&
    children.length > initialVisibleProjects;

  return (
    <>
      <div className="mt-14 grid gap-7 lg:grid-cols-2">
        {visibleProjects}
      </div>

      {hasMore && (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll(!showAll)}
            className="rounded-full border border-[var(--border)] bg-[var(--card)] px-7 py-3.5 text-xs font-bold text-[var(--foreground)] transition-all duration-200 hover:-translate-y-1 hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            {showAll ? "Show Less Projects" : "Show More Projects"}
          </button>
        </div>
      )}
    </>
  );
}
