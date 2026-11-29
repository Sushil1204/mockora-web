import type { Notification, NotificationType } from "./types";

export type NotificationView = "all" | "unread" | "bookings" | "reminders";

const reminderTypes = new Set<NotificationType>([
  "PAYMENT_DEADLINE_REMINDER",
  "INTERVIEW_REMINDER",
  "FEEDBACK_REQUESTED",
  "FEEDBACK_REMINDER",
]);

/**
 * Groups the existing notification types into the inbox views. Booking views
 * keep decision and confirmation events; reminders keep deadline, interview,
 * and feedback nudges. No notification data is rewritten.
 */
export function filterNotifications(
  notifications: Notification[],
  view: NotificationView,
) {
  if (view === "unread") {
    return notifications.filter((notification) => !notification.isRead);
  }

  if (view === "bookings") {
    return notifications.filter(
      (notification) => !reminderTypes.has(notification.type),
    );
  }

  if (view === "reminders") {
    return notifications.filter((notification) =>
      reminderTypes.has(notification.type),
    );
  }

  return notifications;
}

export function notificationViewCounts(notifications: Notification[]) {
  return {
    all: notifications.length,
    unread: notifications.filter((notification) => !notification.isRead).length,
    bookings: filterNotifications(notifications, "bookings").length,
    reminders: filterNotifications(notifications, "reminders").length,
  };
}
