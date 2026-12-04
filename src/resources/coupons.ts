import { HttpClient } from '../http-client';
import {
  Coupon,
  CouponActionRequest,
  CouponPage,
  CreateCouponRequest,
  LookupCouponRequest,
  PageCouponsRequest,
  RequestOptions,
  UpdateCouponRequest,
} from '../types';
import { throwIfValidationErrors, validateRequired } from '../utils/validation';

export class Coupons {
  constructor(private httpClient: HttpClient) {}

  async create(request: CreateCouponRequest, options: RequestOptions = {}): Promise<Coupon> {
    requireFields(request, ['code', 'profile', 'benefits', 'promoDefaults']);
    return this.write('/coupons/create', request, options);
  }

  async lookup(request: LookupCouponRequest): Promise<Coupon> {
    requireFields(request, ['couponId']);
    return this.httpClient.postResource<Coupon>('/coupons/lookup', 'coupon', request);
  }

  async update(request: UpdateCouponRequest, options: RequestOptions = {}): Promise<Coupon> {
    requireFields(request, ['couponId']);
    return this.write('/coupons/update', request, options);
  }

  async page(request: PageCouponsRequest): Promise<CouponPage> {
    requireFields(request, ['pageNumber']);
    return this.httpClient.postResource<CouponPage>('/coupons/page', 'page', request);
  }

  async archive(request: CouponActionRequest, options: RequestOptions = {}): Promise<Coupon> {
    requireFields(request, ['couponId']);
    return this.write('/coupons/archive', request, options);
  }

  private write(path: string, request: unknown, options: RequestOptions): Promise<Coupon> {
    return this.httpClient.postResource<Coupon>(path, 'coupon', request, {
      headers: idempotencyHeaders(options.idempotencyKey),
    });
  }
}

function requireFields(request: unknown, fields: string[]): void {
  throwIfValidationErrors(validateRequired(request as Record<string, unknown>, fields));
}

function idempotencyHeaders(key?: string): Record<string, string> {
  return key ? { 'Idempotency-Key': key } : {};
}
