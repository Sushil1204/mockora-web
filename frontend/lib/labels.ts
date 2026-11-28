import type {
  AccountStatus,
  AdminPayoutStatus,
  BookingStatus,
  CandidateGoal,
  CareerStage,
  PaymentStatus,
  VerificationStatus,
} from "./types";

export const careerStageLabels: Record<CareerStage, string> = {
  STUDENT: "Student",
  FRESHER: "Fresher",
  EARLY_CAREER: "Early career",
  MID_CAREER: "Mid career",
  SENIOR: "Senior professional",
  CAREER_SWITCHER: "Career switcher",
};

export const candidateGoalLabels: Record<CandidateGoal, string> = {
  TECHNICAL_KNOWLEDGE: "Technical or domain knowledge",
  COMMUNICATION: "Communication",
  PROBLEM_SOLVING: "Problem solving",
  CONFIDENCE: "Confidence",
  BEHAVIORAL: "Behavioral interviewing",
  LEADERSHIP: "Leadership",
  OVERALL_PREPARATION: "Overall interview preparation",
};

export const verificationStatusLabels: Record<VerificationStatus, string> = {
  DRAFT: "Draft",
  SUBMITTED: "Submitted",
  UNDER_REVIEW: "Under review",
  APPROVED: "Approved",
  REJECTED: "Changes requested",
  SUSPENDED: "Suspended",
};

export const verificationStatusStyles: Record<VerificationStatus, string> = {
  DRAFT: "border-border bg-surface-muted text-muted",
  SUBMITTED: "border-info/20 bg-info-soft text-info",
  UNDER_REVIEW: "border-warning/20 bg-warning-soft text-warning",
  APPROVED: "border-success/20 bg-success-soft text-success",
  REJECTED: "border-error/20 bg-error-soft text-error",
  SUSPENDED: "border-error/20 bg-error-soft text-error",
};

export const bookingStatusLabels: Record<BookingStatus, string> = {
  PENDING_EXPERT_APPROVAL: "Awaiting expert approval",
  APPROVED_PENDING_PAYMENT: "Approved — payment required",
  CONFIRMED: "Confirmed",
  DECLINED: "Declined",
  EXPIRED: "Expired",
  CANCELLED: "Cancelled",
  IN_PROGRESS: "In progress",
  COMPLETED_PENDING_FEEDBACK: "Feedback pending",
  COMPLETED: "Completed",
};

export const bookingStatusStyles: Record<BookingStatus, string> = {
  PENDING_EXPERT_APPROVAL: "border-warning/20 bg-warning-soft text-warning",
  APPROVED_PENDING_PAYMENT: "border-info/20 bg-info-soft text-info",
  CONFIRMED: "border-success/20 bg-success-soft text-success",
  DECLINED: "border-error/20 bg-error-soft text-error",
  EXPIRED: "border-border bg-surface-muted text-muted",
  CANCELLED: "border-border bg-surface-muted text-muted",
  IN_PROGRESS: "border-info/20 bg-info-soft text-info",
  COMPLETED_PENDING_FEEDBACK: "border-warning/20 bg-warning-soft text-warning",
  COMPLETED: "border-success/20 bg-success-soft text-success",
};

export const accountStatusLabels: Record<AccountStatus, string> = {
  ACTIVE: "Active",
  SUSPENDED: "Suspended",
  DEACTIVATED: "Deactivated",
};

export const accountStatusStyles: Record<AccountStatus, string> = {
  ACTIVE: "border-success/20 bg-success-soft text-success",
  SUSPENDED: "border-error/20 bg-error-soft text-error",
  DEACTIVATED: "border-border bg-surface-muted text-muted",
};

export const paymentStatusLabels: Record<PaymentStatus, string> = {
  CREATED: "Created",
  PENDING: "Pending",
  SUCCEEDED: "Succeeded",
  FAILED: "Failed",
  CANCELLED: "Cancelled",
  REFUND_PENDING: "Partially refunded",
  REFUNDED: "Refunded",
};

export const paymentStatusStyles: Record<PaymentStatus, string> = {
  CREATED: "border-border bg-surface-muted text-muted",
  PENDING: "border-warning/20 bg-warning-soft text-warning",
  SUCCEEDED: "border-success/20 bg-success-soft text-success",
  FAILED: "border-error/20 bg-error-soft text-error",
  CANCELLED: "border-border bg-surface-muted text-muted",
  REFUND_PENDING: "border-warning/20 bg-warning-soft text-warning",
  REFUNDED: "border-info/20 bg-info-soft text-info",
};

export const payoutStatusLabels: Record<AdminPayoutStatus, string> = {
  PENDING: "Pending",
  ELIGIBLE: "Eligible",
  PROCESSING: "Processing",
  PAID: "Paid",
  FAILED: "Failed",
  REVERSED: "Reversed",
};

export const payoutStatusStyles: Record<AdminPayoutStatus, string> = {
  PENDING: "border-warning/20 bg-warning-soft text-warning",
  ELIGIBLE: "border-info/20 bg-info-soft text-info",
  PROCESSING: "border-warning/20 bg-warning-soft text-warning",
  PAID: "border-success/20 bg-success-soft text-success",
  FAILED: "border-error/20 bg-error-soft text-error",
  REVERSED: "border-border bg-surface-muted text-muted",
};

export function formatMoney(
  amount: number,
  currency: string | null | undefined,
) {
  if (!currency || !/^[a-z]{3}$/i.test(currency)) {
    return "—";
  }

  return new Intl.NumberFormat("en", {
    style: "currency",
    currency: currency.toUpperCase(),
    maximumFractionDigits: 0,
  }).format(amount);
}

/** The application renders every instant in Indian Standard Time. */
export const APP_TIME_ZONE = "Asia/Kolkata";
export const APP_TIME_ZONE_LABEL = "IST";

export function formatDateTime(value: string) {
  const formatted = new Intl.DateTimeFormat("en", {
    timeZone: APP_TIME_ZONE,
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));

  return `${formatted} ${APP_TIME_ZONE_LABEL}`;
}

export function formatLongDate(value: string) {
  return new Intl.DateTimeFormat("en", {
    timeZone: APP_TIME_ZONE,
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(value));
}

export function formatBookingDateTime(value: string) {
  const formatted = new Intl.DateTimeFormat("en", {
    timeZone: APP_TIME_ZONE,
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(value));

  return `${formatted} ${APP_TIME_ZONE_LABEL}`;
}

export function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function formatDisplayDate(value: string): string {
  return new Date(`${value}T00:00:00.000Z`).toLocaleDateString("en", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}
