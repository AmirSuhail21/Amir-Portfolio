
"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { moveProject } from "@/app/admin/projects/actions";

type Props = {
  projectId: string;
  isFirst: boolean;
  isLast: boolean;
};

export default function ProjectReorderControls({
  projectId,
  isFirst,
  isLast,
}: Props) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState("");

  function handleMove(direction: "up" | "down") {
    setError("");

    startTransition(async () => {
      const result = await moveProject(projectId, direction);

      if (!result.success) {
        setError(result.error || "Unable to reorder project.");
        return;
      }

      router.refresh();
    });
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => handleMove("up")}
          disabled={isFirst || isPending}
          aria-label="Move project up"
          title="Move up"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-lg font-bold text-[var(--foreground)] transition hover:border-[var(--accent)]/40 hover:text-[var(--accent)] disabled:cursor-not-allowed disabled:opacity-30"
        >
          ↑
        </button>

        <button
          type="button"
          onClick={() => handleMove("down")}
          disabled={isLast || isPending}
          aria-label="Move project down"
          title="Move down"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-lg font-bold text-[var(--foreground)] transition hover:border-[var(--accent)]/40 hover:text-[var(--accent)] disabled:cursor-not-allowed disabled:opacity-30"
        >
          ↓
        </button>
      </div>

      {isPending && (
        <span className="text-[10px] text-[var(--muted)]">
          Moving...
        </span>
      )}

      {error && (
        <span className="max-w-32 text-[10px] text-red-500">
          {error}
        </span>
      )}
    </div>
  );
}
