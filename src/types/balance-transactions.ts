import type { Amount } from './money';

export interface PageBalanceTransactionsRequest {
  pageNumber?: number;
  pageSize?: number;
}

export interface LookupBalanceTransactionRequest {
  transactionId: string;
}

export interface PaymentBalanceTransactionAmount extends Amount {
  /** Portion still available for a refund or payout, in minor units. */
  available: number;
  /** Portion committed to unresolved refunds or payouts, in minor units. */
  pending: number;
  /** Portion consumed by completed refunds or payouts, in minor units. */
  spent: number;
}

export const BalanceTransactionTypes = {
  Payment: 'payment',
  Refund: 'refund',
  Payout: 'payout',
} as const;
export type BalanceTransactionType =
  (typeof BalanceTransactionTypes)[keyof typeof BalanceTransactionTypes];

export const BalanceTransactionAllocationStatuses = {
  Pending: 'pending',
  Completed: 'completed',
} as const;
export type BalanceTransactionAllocationStatus =
  (typeof BalanceTransactionAllocationStatuses)[keyof typeof BalanceTransactionAllocationStatuses];

interface BalanceTransactionAllocationBase {
  id: string;
  status: BalanceTransactionAllocationStatus;
  createdAt: Date;
  updatedAt: Date;
  completedAt?: Date;
}

export interface BalanceTransactionRefundAllocation extends BalanceTransactionAllocationBase {
  type: 'refund';
  refund: {
    id: string;
    amount: Amount;
  };
  payout?: never;
}

export interface BalanceTransactionPayoutAllocation extends BalanceTransactionAllocationBase {
  type: 'payout';
  payout: {
    id: string;
    amount: Amount;
  };
  refund?: never;
}

export type BalanceTransactionAllocation =
  BalanceTransactionRefundAllocation | BalanceTransactionPayoutAllocation;

interface BalanceTransactionBase<TAmount extends Amount = Amount> {
  id: string;
  type: BalanceTransactionType;
  amount: TAmount;
  createdAt: Date;
  availableAt?: Date;
  /** @deprecated Inspect allocations for current payout participation. */
  claimedAt?: Date;
  /** @deprecated Inspect completed allocations for consumed amounts. */
  paidAt?: Date;
}

export interface PaymentBalanceTransaction extends BalanceTransactionBase<PaymentBalanceTransactionAmount> {
  type: 'payment';
  orderId: string;
  paymentId: string;
  refundId?: never;
  /** @deprecated Inspect allocations because one payment transaction can fund many payouts. */
  payoutId?: string;
  allocations?: BalanceTransactionAllocation[];
  availableAmount?: Amount;
  pendingAmount?: Amount;
  spentAmount?: Amount;
}

export interface RefundBalanceTransaction extends BalanceTransactionBase {
  type: 'refund';
  orderId: string;
  refundId: string;
  paymentId?: never;
  payoutId?: never;
  allocations?: never;
  availableAmount?: never;
  pendingAmount?: never;
  spentAmount?: never;
}

export interface PayoutDebitBalanceTransaction extends BalanceTransactionBase {
  type: 'payout';
  payoutId: string;
  orderId?: never;
  paymentId?: never;
  refundId?: never;
  allocations?: never;
  availableAmount?: never;
  pendingAmount?: never;
  spentAmount?: never;
}

export type BalanceTransaction =
  PaymentBalanceTransaction | RefundBalanceTransaction | PayoutDebitBalanceTransaction;

export interface BalanceTransactionPage {
  number: number;
  size: number;
  transactions?: BalanceTransaction[];
}
