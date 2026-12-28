import 'server-only';

interface PaymentProvider {
  verify(order: { reference: string; amountPaise: number; currency: 'INR' }): Promise<{
    mode: 'demo'; status: 'unpaid';
  } | {
    mode: 'live'; status: 'unpaid' | 'paid';
  }>;
}

// Only a future server adapter verifying the provider's reference, amount,
// currency and captured status may return a paid result.
export const paymentProvider: PaymentProvider = {
  async verify() { return { mode: 'demo', status: 'unpaid' }; },
};
