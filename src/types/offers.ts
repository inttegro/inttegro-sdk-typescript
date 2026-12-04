import type { CustomData } from './custom-data';
import type { Amount, AmountParams } from './money';

export interface OfferProfile {
  name: string;
  about?: string;
}

export type CouponBenefitParams =
  | {
      type: 'percent_off';
      percentOff: { percentage: string };
      amountOff?: never;
    }
  | {
      type: 'amount_off';
      amountOff: { amount: AmountParams };
      percentOff?: never;
    };

export type CouponBenefit =
  | {
      type: 'percent_off';
      percentOff: { percentage: string };
      amountOff?: never;
    }
  | {
      type: 'amount_off';
      amountOff: { amount: Amount };
      percentOff?: never;
    };

export interface CouponPromoDefaults {
  duration: {
    value: number;
    unit: 'day';
  };
}

export interface Coupon {
  id: string;
  code: string;
  profile: OfferProfile;
  active: boolean;
  benefits: CouponBenefit[];
  promoDefaults: CouponPromoDefaults;
  createdAt: Date;
  reference?: string;
  customData?: CustomData;
  updatedAt?: Date;
  archivedAt?: Date;
}

export interface CreateCouponRequest {
  code: string;
  profile: OfferProfile;
  benefits: CouponBenefitParams[];
  promoDefaults: CouponPromoDefaults;
  reference?: string;
  customData?: CustomData;
}

export interface LookupCouponRequest {
  couponId: string;
}

export interface UpdateCouponRequest {
  couponId: string;
  profile?: Partial<OfferProfile>;
  reference?: string;
  promoDefaults?: CouponPromoDefaults;
}

export interface CouponActionRequest {
  couponId: string;
}

export interface PageCouponsRequest {
  pageNumber: number;
  pageSize?: number;
}

export interface CouponPage {
  number: number;
  size: number;
  coupons: Coupon[];
}

export type DiscountCondition = {
  type: 'minimum_order_amount';
  minimumOrderAmount: { amount: Amount };
};

export type DiscountConditionParams = {
  type: 'minimum_order_amount';
  minimumOrderAmount: { amount: AmountParams };
};

export type DiscountAppliesTo =
  | { type: 'order' }
  | {
      type: 'line_item_type';
      lineItemType: { type: 'product' | 'bundle' | 'shipping' | 'fee' };
    }
  | {
      type: 'product_type';
      productType: {
        type: 'physical' | 'digital' | 'service' | 'voucher' | 'custom' | 'cause';
      };
    }
  | { type: 'product'; product: { ids: string[] } }
  | { type: 'bundle'; bundle: { ids: string[] } };

export type DiscountBenefitParams =
  | {
      type: 'percent_off';
      percentOff: { percentage: string; maximumAmount?: AmountParams };
      amountOff?: never;
    }
  | {
      type: 'amount_off';
      amountOff: { amount: AmountParams; application: 'once' | 'per_unit' };
      percentOff?: never;
    };

export type DiscountBenefit =
  | {
      type: 'percent_off';
      percentOff: { percentage: string; maximumAmount?: Amount };
      amountOff?: never;
    }
  | {
      type: 'amount_off';
      amountOff: { amount: Amount; application: 'once' | 'per_unit' };
      percentOff?: never;
    };

export interface Discount {
  id: string;
  profile: OfferProfile;
  conditions: DiscountCondition[];
  appliesTo: DiscountAppliesTo[];
  benefit: DiscountBenefit;
  active: boolean;
  createdAt: Date;
  reference?: string;
  customData?: CustomData;
  updatedAt?: Date;
  archivedAt?: Date;
}

export interface CreateDiscountRequest {
  profile: OfferProfile;
  conditions: DiscountConditionParams[];
  appliesTo: DiscountAppliesTo[];
  benefit: DiscountBenefitParams;
  reference?: string;
  customData?: CustomData;
}

export interface LookupDiscountRequest {
  discountId: string;
}

export interface AssignDiscountCatalogTarget {
  type: 'product' | 'bundle';
  id: string;
}

export interface UpdateDiscountRequest {
  discountId: string;
  profile?: Partial<OfferProfile>;
  reference?: string;
  assignCatalogTarget?: AssignDiscountCatalogTarget;
}

export interface DiscountActionRequest {
  discountId: string;
}

export interface PageDiscountsRequest {
  pageNumber: number;
  pageSize?: number;
}

export interface DiscountPage {
  number: number;
  size: number;
  discounts: Discount[];
}

export type PromotionTargetType = 'coupon' | 'discount';
export type PromotionStatus = 'scheduled' | 'inactive' | 'active' | 'ended';
export type PromotionActivationMode = 'automatic' | 'manual';
export type PromotionVisibility = 'public' | 'private';

export interface PromotionSchedule {
  startsAt: Date;
  endsAt: Date;
  visibility: PromotionVisibility;
}

export interface PromotionScheduleParams {
  startsAt: Date | string;
  endsAt?: Date | string;
  visibility: PromotionVisibility;
}

export interface PromotionScheduleAdjustment {
  id: string;
  previousEndsAt: Date;
  endsAt: Date;
  direction: 'extended' | 'shortened';
  createdAt: Date;
  reason?: string;
}

export type CreatePromotionRequest = {
  profile: OfferProfile;
  schedule: PromotionScheduleParams;
  activation: { mode: PromotionActivationMode };
  priority: number;
  customData?: CustomData;
} & (
  | { type: 'coupon'; coupon: { id: string }; discount?: never }
  | { type: 'discount'; discount: { id: string }; coupon?: never }
);

export interface Promotion {
  id: string;
  type: PromotionTargetType;
  profile: OfferProfile;
  schedule: PromotionSchedule;
  activation: { mode: PromotionActivationMode };
  priority: number;
  status: PromotionStatus;
  createdAt: Date;
  coupon?: { id: string };
  discount?: { id: string };
  customData?: CustomData;
  updatedAt?: Date;
  firstActivatedAt?: Date;
  activatedAt?: Date;
  deactivatedAt?: Date;
  scheduleAdjustments?: PromotionScheduleAdjustment[];
  archivedAt?: Date;
}

export interface LookupPromotionRequest {
  promoId: string;
}

export interface UpdatePromotionRequest {
  promoId: string;
  profile?: Partial<OfferProfile>;
  schedule?: Partial<PromotionScheduleParams>;
  activation?: { mode?: PromotionActivationMode };
  priority?: number;
  customData?: CustomData;
}

export interface PromotionActionRequest {
  promoId: string;
}

export interface AdjustPromotionScheduleRequest {
  promoId: string;
  endsAt: Date | string;
  reason?: string;
}

export interface PagePromotionsRequest {
  pageNumber: number;
  pageSize?: number;
  includeTargets?: boolean;
  targetType?: PromotionTargetType;
  targetId?: string;
}

export interface PromotionPage {
  number: number;
  size: number;
  promos: Promotion[];
  coupons: Coupon[];
  discounts: Discount[];
}
