import type { Prisma } from "@prisma/client";

type PricingClient = Pick<Prisma.TransactionClient, "pricingRule">;

/**
 * Returns the pricing rule that applies to a session duration at a given time.
 * The booking snapshots these amounts so later rule edits never change it.
 */
export function findActivePricingRule(
  client: PricingClient,
  durationMinutes: number,
  at = new Date(),
) {
  return client.pricingRule.findFirst({
    where: {
      durationMinutes,
      isActive: true,
      effectiveFrom: { lte: at },
      OR: [{ effectiveUntil: null }, { effectiveUntil: { gt: at } }],
    },
    orderBy: { effectiveFrom: "desc" },
    select: {
      candidatePriceAmount: true,
      expertPayoutAmount: true,
      platformAmount: true,
      currency: true,
    },
  });
}
