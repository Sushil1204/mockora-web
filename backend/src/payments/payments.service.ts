import { HttpStatus, Injectable } from "@nestjs/common";
import type { Prisma } from "@prisma/client";

import type { PublicUser } from "../auth/auth.types";
import { BookingsService } from "../bookings/bookings.service";
import { AppException } from "../common/errors/app.exception";
import { PrismaService } from "../prisma/prisma.service";

const paymentInclude = {
  booking: {
    select: {
      id: true,
      candidateUserId: true,
      status: true,
      paymentDeadline: true,
      reservation: { select: { id: true, status: true } },
    },
  },
} satisfies Prisma.PaymentInclude;

type PaymentRecord = Prisma.PaymentGetPayload<{
  include: typeof paymentInclude;
}>;

@Injectable()
export class PaymentsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly bookings: BookingsService,
  ) {}

  async getPayment(actor: PublicUser, paymentId: string) {
    await this.bookings.expireOverdueBookings();

    const payment = await this.prisma.payment.findUnique({
      where: { id: paymentId },
      include: paymentInclude,
    });

    if (!payment || payment.booking.candidateUserId !== actor.id) {
      throw this.paymentNotFound();
    }

    return { payment: toPaymentResponse(payment) };
  }

  private paymentNotFound() {
    return new AppException(
      "PAYMENT_NOT_FOUND",
      "The payment does not exist.",
      HttpStatus.NOT_FOUND,
    );
  }
}

function toPaymentResponse(payment: PaymentRecord) {
  return {
    id: payment.id,
    bookingId: payment.bookingId,
    provider: payment.provider,
    status: payment.status,
    amount: payment.amount,
    currency: payment.currency,
    providerReference: payment.providerPaymentReference,
    paidAt: payment.paidAt?.toISOString() ?? null,
    failureReason: payment.failureReason,
    createdAt: payment.createdAt.toISOString(),
    updatedAt: payment.updatedAt.toISOString(),
  };
}
