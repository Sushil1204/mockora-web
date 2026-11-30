import {
  Body,
  Controller,
  Get,
  Headers,
  HttpCode,
  Param,
  ParseUUIDPipe,
  Post,
  Req,
} from "@nestjs/common";
import type { RawBodyRequest } from "@nestjs/common";
import type { Request } from "express";

import type { PublicUser } from "../auth/auth.types";
import { CurrentUser } from "../common/decorators/current-user.decorator";
import { Public } from "../common/decorators/public.decorator";
import { Roles } from "../common/decorators/roles.decorator";
import { ZodValidationPipe } from "../common/pipes/zod-validation.pipe";
import {
  razorpayCheckoutSchema,
  type RazorpayCheckoutInput,
} from "./payments.schemas";
import { RazorpayPaymentsService } from "./razorpay-payments.service";

@Controller()
export class RazorpayPaymentsController {
  constructor(private readonly payments: RazorpayPaymentsService) {}

  @Post("bookings/:bookingId/razorpay-order")
  @Roles("CANDIDATE")
  createOrder(
    @CurrentUser() user: PublicUser,
    @Param("bookingId", new ParseUUIDPipe()) bookingId: string,
    @Headers("idempotency-key") idempotencyKey?: string,
  ) {
    return this.payments.createOrder(user, bookingId, idempotencyKey);
  }

  @Post("payments/razorpay/verify")
  @HttpCode(200)
  @Roles("CANDIDATE")
  verifyCheckout(
    @CurrentUser() user: PublicUser,
    @Body(new ZodValidationPipe(razorpayCheckoutSchema))
    input: RazorpayCheckoutInput,
  ) {
    return this.payments.verifyCheckout(user, input);
  }

  @Get("bookings/:bookingId/payment-status")
  @Roles("CANDIDATE")
  getStatus(
    @CurrentUser() user: PublicUser,
    @Param("bookingId", new ParseUUIDPipe()) bookingId: string,
  ) {
    return this.payments.getBookingPaymentStatus(user, bookingId);
  }

  @Post("payments/razorpay/webhook")
  @Public()
  @HttpCode(200)
  webhook(
    @Req() request: RawBodyRequest<Request>,
    @Headers("x-razorpay-signature") signature?: string,
    @Headers("x-razorpay-event-id") eventId?: string,
  ) {
    const rawBody = request.rawBody;

    if (!rawBody) {
      return this.payments.handleWebhook("", signature, eventId);
    }

    return this.payments.handleWebhook(rawBody, signature, eventId);
  }
}
