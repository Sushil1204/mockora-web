// Imported before AppModule so ConfigModule.forRoot sees these values when it
// evaluates the module graph. Kept in a separate module because ES imports are
// evaluated in order.
process.env.PAYMENT_PROVIDER = "razorpay";
process.env.RAZORPAY_KEY_ID = "rzp_test_key";
process.env.RAZORPAY_KEY_SECRET = "rzp_test_secret";
process.env.RAZORPAY_WEBHOOK_SECRET = "rzp_test_webhook_secret";

export {};
