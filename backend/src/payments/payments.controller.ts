import { Controller, Get, Param, ParseUUIDPipe } from "@nestjs/common";

import type { PublicUser } from "../auth/auth.types";
import { CurrentUser } from "../common/decorators/current-user.decorator";
import { Roles } from "../common/decorators/roles.decorator";
import { PaymentsService } from "./payments.service";

@Controller("payments")
@Roles("CANDIDATE")
export class PaymentsController {
  constructor(private readonly payments: PaymentsService) {}

  @Get(":paymentId")
  getPayment(
    @CurrentUser() user: PublicUser,
    @Param("paymentId", new ParseUUIDPipe()) paymentId: string,
  ) {
    return this.payments.getPayment(user, paymentId);
  }
}
