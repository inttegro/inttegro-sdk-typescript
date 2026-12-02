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

/** Effective payout settings returned after a configuration change. */
export interface PayoutSettingsMutation {
  /** Updated currency-to-financial-account assignments, when returned. */
  destinations?: PayoutDestinations;
  /** Payout settings identifier, when returned. */
  id?: string;
  /** Updated foreign-exchange setting, when returned. */
  fxEnabled?: boolean;
  /** Effective platform payout amount limits. */
  limits: PayoutSettingsLimits;
  /** Updated payout schedule, when returned. */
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
  /** Smallest permitted payout amount. Must not exceed `max`. */
  min: number;
  /** Largest permitted payout amount. */
  max: number;
}

/** Currency-specific ranges accepted by the payout limits operation. */
export interface PayoutAmountLimitsInput {
  /** Inclusive range for Ghana cedi payouts. */
  ghs: PayoutAmountRangeInput;
}

/** Typed payout limits to update. */
export interface PayoutLimitsInput {
  /** Inclusive amount ranges keyed by supported currency. */
  amount: PayoutAmountLimitsInput;
}

/** Request for updating the application's payout amount limits. */
export interface SetPayoutLimitsRequest {
  /** Payout limit values to apply. */
  limits: PayoutLimitsInput;
}

/** Canonical balance-transaction aging rules accepted by the payout API. */
export const PayoutBTAgingSpecIds = {
  Immediate: 'bt_aging_spec_immediate',
  Hourly24: 'bt_aging_spec_24_hourly',
  Hourly48: 'bt_aging_spec_48_hourly',
  Hourly168: 'bt_aging_spec_168_hourly',
} as const;
export type PayoutBTAgingSpecId = (typeof PayoutBTAgingSpecIds)[keyof typeof PayoutBTAgingSpecIds];

/** Selects one canonical payout aging rule. */
export interface PayoutBTAgingSpecSelection {
  /** Stable public identifier for the rule to apply. */
  id: PayoutBTAgingSpecId;
}

/** Request for changing payout balance-transaction aging. */
export interface SetPayoutBTAgingSpecRequest {
  /** Rule to use for future payout eligibility checks. */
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
