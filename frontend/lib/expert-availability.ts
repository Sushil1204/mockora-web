import { APP_TIME_ZONE } from "@/lib/labels";

export type AvailabilitySlot = { startsAt: string; endsAt: string };

/**
 * Returns the calendar day (in the platform timezone) that a slot belongs to,
 * formatted as `YYYY-MM-DD` so it can be used as a stable group key.
 */
export function availabilityDayKey(value: string): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: APP_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date(value));

  const values = Object.fromEntries(
    parts
      .filter((part) => part.type !== "literal")
      .map((part) => [part.type, part.value]),
  );

  return `${values.year}-${values.month}-${values.day}`;
}

export function formatAvailabilityDay(key: string): string {
  return new Intl.DateTimeFormat("en", {
    weekday: "long",
    month: "short",
    day: "numeric",
  }).format(new Date(`${key}T12:00:00.000Z`));
}

export function formatAvailabilityTime(value: string): string {
  return new Intl.DateTimeFormat("en", {
    timeZone: APP_TIME_ZONE,
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(value));
}

/** Groups slots by local day while keeping the API's chronological order. */
export function groupAvailabilitySlots<T extends AvailabilitySlot>(
  slots: T[],
): Array<{ key: string; slots: T[] }> {
  const groups = new Map<string, T[]>();

  for (const slot of slots) {
    const key = availabilityDayKey(slot.startsAt);
    const group = groups.get(key) ?? [];
    group.push(slot);
    groups.set(key, group);
  }

  return [...groups.entries()].map(([key, group]) => ({
    key,
    slots: group,
  }));
}

export function slotDurationMinutes(slot: AvailabilitySlot): number {
  return Math.round(
    (new Date(slot.endsAt).getTime() - new Date(slot.startsAt).getTime()) /
      60_000,
  );
}

export function summarizeAvailability(availability: {
  slots: AvailabilitySlot[];
}): { dayCount: number; slotCount: number; firstDayKey: string | null } {
  const days = groupAvailabilitySlots(availability.slots);

  return {
    dayCount: days.length,
    slotCount: availability.slots.length,
    firstDayKey: days[0]?.key ?? null,
  };
}
