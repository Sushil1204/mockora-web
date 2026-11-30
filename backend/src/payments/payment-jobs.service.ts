import { Injectable, Logger } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { Interval } from "@nestjs/schedule";

import { RazorpayPaymentsService } from "./razorpay-payments.service";

const RECONCILIATION_INTERVAL_MS = 120_000;

@Injectable()
export class PaymentJobsService {
  private readonly logger = new Logger(PaymentJobsService.name);
  private running = false;

  constructor(
    private readonly config: ConfigService,
    private readonly payments: RazorpayPaymentsService,
  ) {}

  @Interval(RECONCILIATION_INTERVAL_MS)
  async reconcile(): Promise<void> {
    if (
      this.config.get<string>("NODE_ENV") === "test" ||
      this.running ||
      !this.payments.isEnabled()
    ) {
      return;
    }

    this.running = true;

    try {
      const recovered = await this.payments.reconcileStalePayments();

      if (recovered > 0) {
        this.logger.log(`Reconciled ${recovered} stale Razorpay payment(s).`);
      }
    } catch (error) {
      this.logger.error(
        "Payment reconciliation failed; it will retry on the next interval.",
        error as Error,
      );
    } finally {
      this.running = false;
    }
  }
}
