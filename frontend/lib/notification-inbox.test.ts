import { describe, expect, it } from "vitest";

import type { Notification } from "./types";

import {
  filterNotifications,
  notificationViewCounts,
} from "./notification-inbox";

const notifications: Notification[] = [
  {
    id: "notification-1",
    type: "BOOKING_CONFIRMED",
    title: "Your booking is confirmed",
    body: "The interview slot is secured.",
    data: { bookingId: "booking-1" },
    readAt: null,
    isRead: false,
    createdAt: "2026-11-23T10:00:00.000Z",
  },
  {
    id: "notification-2",
    type: "PAYMENT_DEADLINE_REMINDER",
    title: "Payment is due soon",
    body: "Complete payment within the hour.",
    data: { bookingId: "booking-2" },
    readAt: "2026-11-23T09:00:00.000Z",
    isRead: true,
    createdAt: "2026-11-23T08:00:00.000Z",
  },
  {
    id: "notification-3",
    type: "FEEDBACK_REQUESTED",
    title: "Feedback requested",
    body: "Submit the evaluation for your last interview.",
    data: { bookingId: "booking-3" },
    readAt: null,
    isRead: false,
    createdAt: "2026-11-22T10:00:00.000Z",
  },
];

describe("notification inbox views", () => {
  it("filters unread notifications", () => {
    expect(
      filterNotifications(notifications, "unread").map((item) => item.id),
    ).toEqual(["notification-1", "notification-3"]);
  });

  it("splits booking events from reminders", () => {
    expect(
      filterNotifications(notifications, "bookings").map((item) => item.id),
    ).toEqual(["notification-1"]);
    expect(
      filterNotifications(notifications, "reminders").map((item) => item.id),
    ).toEqual(["notification-2", "notification-3"]);
  });

  it("counts every view from the loaded notifications", () => {
    expect(notificationViewCounts(notifications)).toEqual({
      all: 3,
      unread: 2,
      bookings: 1,
      reminders: 2,
    });
  });
});
