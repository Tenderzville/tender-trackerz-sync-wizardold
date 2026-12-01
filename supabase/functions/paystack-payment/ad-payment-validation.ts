export interface PaystackAdTransaction {
  status: string;
  amount: number;
  currency: string;
  reference: string;
  metadata?: Record<string, unknown> | null;
}

export interface ExpectedAdPayment {
  reference: string;
  adId: number;
  userId: string;
  amountKes: number;
  authenticatedUserId?: string | null;
}

export function matchesExpectedAdPayment(
  transaction: PaystackAdTransaction,
  expected: ExpectedAdPayment,
): boolean {
  if (
    !Number.isSafeInteger(expected.adId) ||
    !Number.isSafeInteger(expected.amountKes) ||
    expected.amountKes <= 0 ||
    !expected.userId ||
    (expected.authenticatedUserId && expected.authenticatedUserId !== expected.userId)
  ) {
    return false;
  }

  const metadata = transaction.metadata;
  return (
    transaction.status === "success" &&
    transaction.reference === expected.reference &&
    transaction.amount === expected.amountKes * 100 &&
    transaction.currency === "KES" &&
    metadata?.payment_type === "ad_payment" &&
    Number(metadata.ad_id) === expected.adId &&
    metadata.user_id === expected.userId
  );
}