import { describe, expect, it } from 'bun:test';
import { matchesExpectedAdPayment } from './ad-payment-validation';

const transaction = {
  status: 'success',
  amount: 100000,
  currency: 'KES',
  reference: 'pay_ref_123',
  metadata: { payment_type: 'ad_payment', ad_id: 42, user_id: 'supplier-1' },
};

const expected = {
  reference: 'pay_ref_123',
  adId: 42,
  userId: 'supplier-1',
  amountKes: 1000,
  authenticatedUserId: 'supplier-1',
};

describe('matchesExpectedAdPayment', () => {
  it('accepts a successful exact KES payment for the signed-in ad owner', () => {
    expect(matchesExpectedAdPayment(transaction, expected)).toBe(true);
  });

  it('rejects a payment amount that differs from the ad price', () => {
    expect(matchesExpectedAdPayment({ ...transaction, amount: 99999 }, expected)).toBe(false);
  });

  it('rejects a payment in a different currency', () => {
    expect(matchesExpectedAdPayment({ ...transaction, currency: 'USD' }, expected)).toBe(false);
  });

  it('rejects a transaction Paystack has not marked successful', () => {
    expect(matchesExpectedAdPayment({ ...transaction, status: 'abandoned' }, expected)).toBe(false);
  });

  it('rejects a different payment reference', () => {
    expect(matchesExpectedAdPayment({ ...transaction, reference: 'another_ref' }, expected)).toBe(false);
  });

  it('rejects transaction metadata for a different user', () => {
    expect(matchesExpectedAdPayment({ ...transaction, metadata: { ...transaction.metadata, user_id: 'other-user' } }, expected)).toBe(false);
  });

  it('rejects an authenticated caller who does not own the ad', () => {
    expect(matchesExpectedAdPayment(transaction, { ...expected, authenticatedUserId: 'other-user' })).toBe(false);
  });
});