import { HttpClient } from '../http-client';
import {
  CreateDiscountRequest,
  Discount,
  DiscountActionRequest,
  DiscountPage,
  LookupDiscountRequest,
  PageDiscountsRequest,
  RequestOptions,
  UpdateDiscountRequest,
} from '../types';
import { throwIfValidationErrors, validateRequired } from '../utils/validation';

export class Discounts {
  constructor(private httpClient: HttpClient) {}

  async create(request: CreateDiscountRequest, options: RequestOptions = {}): Promise<Discount> {
    requireFields(request, ['profile', 'conditions', 'appliesTo', 'benefit']);
    return this.write('/discounts/create', request, options);
  }

  async lookup(request: LookupDiscountRequest): Promise<Discount> {
    requireFields(request, ['discountId']);
    return this.httpClient.postResource<Discount>('/discounts/lookup', 'discount', request);
  }

  async update(request: UpdateDiscountRequest, options: RequestOptions = {}): Promise<Discount> {
    requireFields(request, ['discountId']);
    return this.write('/discounts/update', request, options);
  }

  async page(request: PageDiscountsRequest): Promise<DiscountPage> {
    requireFields(request, ['pageNumber']);
    return this.httpClient.postResource<DiscountPage>('/discounts/page', 'page', request);
  }

  async archive(request: DiscountActionRequest, options: RequestOptions = {}): Promise<Discount> {
    requireFields(request, ['discountId']);
    return this.write('/discounts/archive', request, options);
  }

  private write(path: string, request: unknown, options: RequestOptions): Promise<Discount> {
    return this.httpClient.postResource<Discount>(path, 'discount', request, {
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
