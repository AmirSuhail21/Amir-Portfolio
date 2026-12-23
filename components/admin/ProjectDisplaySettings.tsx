
"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { updateProjectDisplaySettings } from "@/app/admin/projects/actions";

type Props = {
  initialShowMore: boolean;
  initialVisibleProjects: number;
};

export default function ProjectDisplaySettings({
  initialShowMore,
  initialVisibleProjects,
}: Props) {
  const router = useRouter();

  const [showMore, setShowMore] = useState(initialShowMore);
  const [visibleProjects, setVisibleProjects] = useState(
    String(initialVisibleProjects)
  );
  const [isPending, startTransition] = useTransition();
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  function handleSave() {
    setMessage("");
    setError("");

    const count = Number(visibleProjects);

    if (!Number.isInteger(count) || count < 1) {
      setError("Please enter a valid number (minimum 1).");
      return;
    }

    startTransition(async () => {
      const result = await updateProjectDisplaySettings(showMore, count);

      if (!result.success) {
        setError(result.error || "Unable to save settings.");
        return;
      }

      setMessage("Project display settings saved successfully.");
      router.refresh();
    });
  }

  return (
    <section className="mb-8 rounded-[2rem] border border-[var(--border)] bg-[var(--card)] p-6 shadow-2xl shadow-black/5 dark:shadow-black/20 sm:p-8">
      <div className="border-b border-[var(--border)] pb-5">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent)]">
          Public Portfolio
        </p>

        <h2 className="mt-2 text-xl font-black tracking-tight text-[var(--foreground)]">
          Project Display Settings
        </h2>

        <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
          Control how projects appear on your public portfolio.
        </p>
      </div>

      <div className="mt-6 flex flex-col gap-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-bold text-[var(--foreground)]">
              Show More Projects
            </p>
            <p className="mt-1 text-xs text-[var(--muted)]">
              Allow visitors to reveal all remaining projects.
            </p>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={showMore}
            onClick={() => setShowMore(!showMore)}
            className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${
              showMore ? "bg-[var(--accent)]" : "bg-[var(--border)]"
            }`}
          >
            <span
              className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-transform ${
                showMore ? "translate-x-6" : "translate-x-1"
              }`}
            />
          </button>
        </div>

        <div className="max-w-xs">
          <label
            htmlFor="initial-visible-projects"
            className="text-sm font-bold text-[var(--foreground)]"
          >
            Initially Show Projects
          </label>

          <p className="mt-1 text-xs leading-5 text-[var(--muted)]">
            Number of projects visible when the website first loads.
          </p>

          <input
            id="initial-visible-projects"
            type="number"
            min="1"
            step="1"
            value={visibleProjects}
            onChange={(event) => setVisibleProjects(event.target.value)}
            className="mt-3 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-sm font-semibold text-[var(--foreground)] outline-none transition focus:border-[var(--accent)]"
          />
        </div>

        <div className="flex flex-col gap-3 border-t border-[var(--border)] pt-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-xs">
            {message && (
              <p className="text-emerald-600 dark:text-emerald-400">
                {message}
              </p>
            )}

            {error && <p className="text-red-500">{error}</p>}
          </div>

          <button
            type="button"
            onClick={handleSave}
            disabled={isPending}
            className="rounded-xl bg-[var(--foreground)] px-6 py-3 text-xs font-bold text-[var(--background)] transition hover:-translate-y-0.5 hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isPending ? "Saving..." : "Save Settings"}
          </button>
        </div>
      </div>
    </section>
  );
}
