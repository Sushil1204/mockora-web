import type { Metadata } from "next";

import {
  PricingRuleEditor,
  PricingRuleForm,
} from "@/components/admin/pricing-rule-form";
import {
  Badge,
  Card,
  EmptyState,
  ErrorState,
  PageHeader,
} from "@/components/ui";
import { formatDateTime, formatMoney } from "@/lib/labels";
import { fetchServerApi } from "@/lib/session";
import type { AdminPricingResponse } from "@/lib/types";

export const metadata: Metadata = {
  title: "Pricing",
};

export const instant = false;

export default async function AdminPricingPage() {
  const response = await fetchServerApi<AdminPricingResponse>(
    "/admin/pricing-rules?includeInactive=true",
  );

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Finance"
        title="Pricing and commission"
        description="Candidate price and expert payout are fixed per duration. The platform share is the difference. Bookings snapshot these amounts at request time, so later edits never change historical bookings."
      />

      <PricingRuleForm />

      {!response ? (
        <ErrorState
          title="Pricing rules could not be loaded"
          description="Refresh the page to try again."
        />
      ) : response.rules.length === 0 ? (
        <EmptyState
          title="No pricing rules configured"
          description="New bookings remain unpriced until an active rule matches their duration."
        />
      ) : (
        <div className="grid gap-4 xl:grid-cols-2">
          {response.rules.map((rule) => (
            <Card key={rule.id} className="p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="text-lg font-semibold text-foreground">
                    {rule.durationMinutes} minutes
                  </h2>
                  <p className="mt-1 text-xs text-muted">
                    Effective {formatDateTime(rule.effectiveFrom)}
                    {rule.effectiveUntil
                      ? ` to ${formatDateTime(rule.effectiveUntil)}`
                      : " onward"}
                  </p>
                </div>
                <Badge variant={rule.isActive ? "success" : "neutral"}>
                  {rule.isActive ? "Active" : "Inactive"}
                </Badge>
              </div>

              <dl className="mt-4 grid grid-cols-3 gap-3">
                <div className="rounded-control bg-surface-muted px-3 py-2">
                  <dt className="text-xs text-muted">Candidate pays</dt>
                  <dd className="mt-1 text-sm font-semibold text-foreground">
                    {formatMoney(rule.candidatePriceAmount, rule.currency)}
                  </dd>
                </div>
                <div className="rounded-control bg-surface-muted px-3 py-2">
                  <dt className="text-xs text-muted">Expert payout</dt>
                  <dd className="mt-1 text-sm font-semibold text-foreground">
                    {formatMoney(rule.expertPayoutAmount, rule.currency)}
                  </dd>
                </div>
                <div className="rounded-control bg-surface-muted px-3 py-2">
                  <dt className="text-xs text-muted">Platform</dt>
                  <dd className="mt-1 text-sm font-semibold text-foreground">
                    {formatMoney(rule.platformAmount, rule.currency)}
                    <span className="ml-1 text-xs font-normal text-muted">
                      {rule.commissionPercent}%
                    </span>
                  </dd>
                </div>
              </dl>

              <p className="mt-3 text-xs text-muted">
                Created by {rule.createdBy?.name ?? "system"} ·{" "}
                {formatDateTime(rule.createdAt)}
              </p>

              <PricingRuleEditor rule={rule} />
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
