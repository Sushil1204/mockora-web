import {
  Body,
  Controller,
  Get,
  Headers,
  HttpCode,
  Param,
  ParseUUIDPipe,
  Post,
  Query,
} from "@nestjs/common";

import type { PublicUser } from "../auth/auth.types";
import { CurrentUser } from "../common/decorators/current-user.decorator";
import { Roles } from "../common/decorators/roles.decorator";
import { ZodValidationPipe } from "../common/pipes/zod-validation.pipe";
import { RazorpayPaymentsService } from "../payments/razorpay-payments.service";
import {
  razorpayRefundSchema,
  type RazorpayRefundInput,
} from "../payments/payments.schemas";
import { AdminFinanceService } from "./admin-finance.service";
import {
  listAdminPaymentsQuerySchema,
  listAdminPayoutsQuerySchema,
  listAdminRefundsQuerySchema,
  markPayoutPaidSchema,
  type ListAdminPaymentsQuery,
  type ListAdminPayoutsQuery,
  type ListAdminRefundsQuery,
  type MarkPayoutPaidInput,
} from "./admin.schemas";

@Controller("admin")
@Roles("ADMIN")
export class AdminFinanceController {
  constructor(
    private readonly finance: AdminFinanceService,
    private readonly razorpay: RazorpayPaymentsService,
  ) {}

  @Get("payments")
  listPayments(
    @Query(new ZodValidationPipe(listAdminPaymentsQuerySchema))
    query: ListAdminPaymentsQuery,
  ) {
    return this.finance.listPayments(query);
  }

  @Get("refunds")
  listRefunds(
    @Query(new ZodValidationPipe(listAdminRefundsQuerySchema))
    query: ListAdminRefundsQuery,
  ) {
    return this.finance.listRefunds(query);
  }

  @Get("payouts")
  listPayouts(
    @Query(new ZodValidationPipe(listAdminPayoutsQuerySchema))
    query: ListAdminPayoutsQuery,
  ) {
    return this.finance.listPayouts(query);
  }

  @Post("payouts/:payoutId/mark-paid")
  @HttpCode(200)
  markPayoutPaid(
    @CurrentUser() actor: PublicUser,
    @Param("payoutId", new ParseUUIDPipe()) payoutId: string,
    @Body(new ZodValidationPipe(markPayoutPaidSchema))
    input: MarkPayoutPaidInput,
  ) {
    return this.finance.markPayoutPaid(actor, payoutId, input);
  }

  @Post("payments/:paymentId/refund")
  @HttpCode(201)
  refundPayment(
    @CurrentUser() actor: PublicUser,
    @Param("paymentId", new ParseUUIDPipe()) paymentId: string,
    @Body(new ZodValidationPipe(razorpayRefundSchema))
    input: RazorpayRefundInput,
    @Headers("idempotency-key") idempotencyKey?: string,
  ) {
    return this.razorpay.createRefund(actor, paymentId, input, idempotencyKey);
  }
}
