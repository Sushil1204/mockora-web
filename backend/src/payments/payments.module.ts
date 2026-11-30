import { Module } from "@nestjs/common";

import { BookingsModule } from "../bookings/bookings.module";
import { NotificationsModule } from "../notifications/notifications.module";
import { BookingPaymentsController } from "./booking-payments.controller";
import { PaymentJobsService } from "./payment-jobs.service";
import { PaymentsController } from "./payments.controller";
import { PaymentsService } from "./payments.service";
import { MockPaymentProvider } from "./providers/mock-payment.provider";
import { PAYMENT_PROVIDER } from "./providers/payment-provider.interface";
import {
  RAZORPAY_CLIENT,
  RazorpaySdkClient,
} from "./providers/razorpay.client";
import { RazorpayPaymentsController } from "./razorpay-payments.controller";
import { RazorpayPaymentsService } from "./razorpay-payments.service";

@Module({
  imports: [BookingsModule, NotificationsModule],
  controllers: [
    BookingPaymentsController,
    PaymentsController,
    RazorpayPaymentsController,
  ],
  providers: [
    MockPaymentProvider,
    { provide: PAYMENT_PROVIDER, useExisting: MockPaymentProvider },
    RazorpaySdkClient,
    { provide: RAZORPAY_CLIENT, useExisting: RazorpaySdkClient },
    PaymentsService,
    RazorpayPaymentsService,
    PaymentJobsService,
  ],
  exports: [PaymentsService, RazorpayPaymentsService],
})
export class PaymentsModule {}
