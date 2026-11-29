import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import {
  formatAvailabilityDay,
  formatAvailabilityTime,
  groupAvailabilitySlots,
  summarizeAvailability,
} from "@/lib/expert-availability";
import { APP_TIME_ZONE_LABEL } from "@/lib/labels";
import type { PublicAvailability } from "@/lib/types";

const MAX_DAYS = 3;
const MAX_SLOTS_PER_DAY = 4;

export function AvailabilityPreview({
  availability,
}: {
  availability: PublicAvailability | null;
}) {
  if (!availability) {
    return null;
  }

  const summary = summarizeAvailability(availability);
  const days = groupAvailabilitySlots(availability.slots).slice(0, MAX_DAYS);

  return (
    <Card className="p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <h2 className="text-lg font-semibold tracking-tight text-foreground">
          Upcoming availability
        </h2>
        <Badge variant="neutral">{APP_TIME_ZONE_LABEL}</Badge>
      </div>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        {summary.slotCount > 0
          ? `${summary.slotCount} open ${
              summary.slotCount === 1 ? "time" : "times"
            } across ${summary.dayCount} ${
              summary.dayCount === 1 ? "day" : "days"
            } in the next two weeks.`
          : "No open times in the next two weeks."}
      </p>

      {days.length > 0 ? (
        <div className="mt-4 space-y-4">
          {days.map(({ key, slots }) => (
            <div key={key}>
              <p className="text-xs font-semibold text-muted">
                {formatAvailabilityDay(key)}
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {slots.slice(0, MAX_SLOTS_PER_DAY).map((slot) => (
                  <span
                    key={slot.startsAt}
                    className="rounded-control border border-primary-200 bg-primary-50 px-2.5 py-1.5 text-xs font-semibold text-primary-700"
                  >
                    {formatAvailabilityTime(slot.startsAt)}
                  </span>
                ))}
                {slots.length > MAX_SLOTS_PER_DAY ? (
                  <span className="px-1 py-1.5 text-xs text-muted">
                    +{slots.length - MAX_SLOTS_PER_DAY} more
                  </span>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="mt-4 rounded-control border border-dashed border-border px-4 py-3 text-sm text-muted">
          Check back soon, or browse other experts with open times.
        </p>
      )}

      <p className="mt-4 border-t border-border pt-3 text-xs leading-relaxed text-muted">
        Times are shown in Indian Standard Time ({APP_TIME_ZONE_LABEL}) and
        require at least {availability.minimumNoticeMinutes / 60} hours&apos;
        notice. Sign in to request an open time.
      </p>
    </Card>
  );
}
