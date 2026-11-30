import type { Amount } from './money';
import type { CustomData } from './custom-data';

export const PayoutStatuses = {
  Initialized: 'initialized',
  Scheduled: 'scheduled',
  Processing: 'processing',
  Executing: 'executing',
  Succeeded: 'succeeded',
  Failed: 'failed',
  Canceled: 'canceled',
} as const;
export type PayoutStatus = (typeof PayoutStatuses)[keyof typeof PayoutStatuses];

export const PayoutBalanceTransactionStatuses = {
  Reserved: 'reserved',
  Completed: 'completed',
  Released: 'released',
} as const;
export type PayoutBalanceTransactionStatus =
  (typeof PayoutBalanceTransactionStatuses)[keyof typeof PayoutBalanceTransactionStatuses];

export const PayoutFailureReasons = {
  ProviderDeclined: 'provider_declined',
  DeliveryFailed: 'delivery_failed',
  TemporarilyUnavailable: 'temporarily_unavailable',
  Unknown: 'unknown',
} as const;
export type PayoutFailureReason = (typeof PayoutFailureReasons)[keyof typeof PayoutFailureReasons];

export interface PayoutSettingsLookupScheduleAgingSpec {
  abide: string;
  publicId: string;
  label: string;
  tPlus: string;
}

export interface PayoutSettingsLookupSchedule {
  agingSpec: PayoutSettingsLookupScheduleAgingSpec;
  description: string;
  interval: string;
  name: string;
  scheduleOn: string;
  type: string;
}

export interface PayoutSettingsMutationScheduleSpec {
  abide: string;
  publicId: string;
  label: string;
  tPlus: string;
}

export interface PayoutSettingsMutationSchedule {
  description: string;
  id: string;
  interval: string;
  name: string;
  scheduleOn: string;
  spec: PayoutSettingsMutationScheduleSpec;
  type: string;
}

export interface PayoutLimitValue {
  value: number;
}

export interface PayoutAmountLimits {
  min: PayoutLimitValue;
  max: PayoutLimitValue;
}

export interface PayoutAmountLimitsByCurrency {
  ghs: PayoutAmountLimits;
}

export interface PayoutSettingsLimits {
  amount: PayoutAmountLimitsByCurrency;
}

export interface PayoutSettingsLookup {
  destinations: PayoutDestinations;
  fxEnabled?: boolean;
  limits: PayoutSettingsLimits;
  schedule?: PayoutSettingsLookupSchedule;
}

export interface PayoutSettingsMutation {
  destinations?: PayoutDestinations;
  id?: string;
  fxEnabled?: boolean;
  limits: PayoutSettingsLimits;
  schedule?: PayoutSettingsMutationSchedule;
}

export interface PayoutDestinations {
  /** Financial account that receives Ghana cedi payouts. */
  ghs?: string;
}

export interface SetPayoutDestinationsRequest {
  destinations: PayoutDestinations;
}

/** Inclusive GHS payout range, expressed in pesewas. */
export interface PayoutAmountRangeInput {
  min: number;
  max: number;
}

/** Closed set of currency-specific payout limits accepted by the API. */
export interface PayoutAmountLimitsInput {
  ghs: PayoutAmountRangeInput;
}

export interface PayoutLimitsInput {
  amount: PayoutAmountLimitsInput;
}

export interface SetPayoutLimitsRequest {
  limits: PayoutLimitsInput;
}

export const PayoutBTAgingSpecIds = {
  Immediate: 'bt_aging_spec_immediate',
  Hourly24: 'bt_aging_spec_24_hourly',
  Hourly48: 'bt_aging_spec_48_hourly',
  Hourly168: 'bt_aging_spec_168_hourly',
} as const;
export type PayoutBTAgingSpecId = (typeof PayoutBTAgingSpecIds)[keyof typeof PayoutBTAgingSpecIds];

export interface PayoutBTAgingSpecSelection {
  id: PayoutBTAgingSpecId;
}

export interface SetPayoutBTAgingSpecRequest {
  btAgingSpec: PayoutBTAgingSpecSelection;
}

export interface SchedulePayoutRequest {
  destinationId: string;
  executeAfter?: Date;
  maxAmount?: number;
  reference: string;
}

export interface LookupPayoutRequest {
  payoutId: string;
}

export interface PagePayoutsRequest {
  pageNumber: number;
  pageSize?: number;
}

export interface PayoutError {
  cause: string;
  message: string;
  occurredAt: Date;
  type: string;
}

export interface PayoutFailure {
  detail: string;
  reason: PayoutFailureReason;
  retryable: boolean;
}

/** A sparse view of one balance transaction's contribution to a payout. */
export interface PayoutBalanceTransaction {
  /** The exact portion allocated to this payout. */
  allocatedAmount: Amount;
  /** The balance transaction's original amount before allocations. */
  amount: Amount;
  /** Unique balance transaction identifier. */
  id: string;
  /** Whether this contribution remains reserved, completed, or released. */
  status: PayoutBalanceTransactionStatus;
}

export interface Payout {
  amount?: Amount;
  /** The payout's own immutable debit; distinct from funding contributions. */
  balanceTransactionId?: string;
  balanceTransactions?: PayoutBalanceTransaction[];
  canceledAt?: Date;
  customData?: CustomData;
  destinationId: string;
  /** @deprecated Use failure for stable, caller-safe failure information. */
  error?: PayoutError;
  executeAfter: Date;
  executedBy?: string;
  expectedAt?: Date;
  failedAt?: Date;
  failure?: PayoutFailure;
  id: string;
  initiatedAt: Date;
  initiatedBy?: string;
  maxAmount: Amount;
  reference?: string;
  scheduleId?: string;
  scheduledAt?: Date;
  scheduledBy?: string;
  sentAt?: Date;
  sourceId?: string;
  status: PayoutStatus;
  succeededAt?: Date;
}

export interface PayoutPage {
  number: number;
  size: number;
  payouts?: Payout[];
}

export interface CancelPayoutRequest {
  payoutId: string;
}
