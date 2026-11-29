import { cn } from "@/lib/cn";
import { scorePercent } from "@/lib/feedback-report";

function barTone(score: number): string {
  if (score >= 4.5) return "bg-success";
  if (score >= 3.5) return "bg-primary-500";
  if (score >= 2.5) return "bg-primary-400";
  if (score >= 1.5) return "bg-warning";
  return "bg-error";
}

/**
 * Visual companion to the printed score. The value and band are always shown
 * as text next to it, so the bar itself is decorative.
 */
export function ScoreBar({
  score,
  className,
}: {
  score: number;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "h-2 w-full overflow-hidden rounded-full bg-surface-muted",
        className,
      )}
    >
      <div
        className={cn("h-full rounded-full", barTone(score))}
        style={{ width: `${scorePercent(score)}%` }}
      />
    </div>
  );
}
