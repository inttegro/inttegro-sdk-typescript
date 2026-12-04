import { HttpClient } from '../http-client';
import {
  AdjustPromotionScheduleRequest,
  CreatePromotionRequest,
  LookupPromotionRequest,
  PagePromotionsRequest,
  Promotion,
  PromotionActionRequest,
  PromotionPage,
  RequestOptions,
  UpdatePromotionRequest,
} from '../types';
import { throwIfValidationErrors, validateRequired } from '../utils/validation';

export class Promotions {
  constructor(private httpClient: HttpClient) {}

  async create(request: CreatePromotionRequest, options: RequestOptions = {}): Promise<Promotion> {
    requireFields(request, ['type', 'profile', 'schedule', 'activation', 'priority']);
    return this.write('/promos/create', request, options);
  }

  async lookup(request: LookupPromotionRequest): Promise<Promotion> {
    requireFields(request, ['promoId']);
    return this.httpClient.postResource<Promotion>('/promos/lookup', 'promo', request);
  }

  async update(request: UpdatePromotionRequest, options: RequestOptions = {}): Promise<Promotion> {
    requireFields(request, ['promoId']);
    return this.write('/promos/update', request, options);
  }

  async page(request: PagePromotionsRequest): Promise<PromotionPage> {
    requireFields(request, ['pageNumber']);
    return this.httpClient.postResource<PromotionPage>('/promos/page', 'page', request);
  }

  async activate(
    request: PromotionActionRequest,
    options: RequestOptions = {}
  ): Promise<Promotion> {
    requireFields(request, ['promoId']);
    return this.write('/promos/activate', request, options);
  }

  async deactivate(
    request: PromotionActionRequest,
    options: RequestOptions = {}
  ): Promise<Promotion> {
    requireFields(request, ['promoId']);
    return this.write('/promos/deactivate', request, options);
  }

  async adjustSchedule(
    request: AdjustPromotionScheduleRequest,
    options: RequestOptions = {}
  ): Promise<Promotion> {
    requireFields(request, ['promoId', 'endsAt']);
    return this.write('/promos/adjust_schedule', request, options);
  }

  async archive(request: PromotionActionRequest, options: RequestOptions = {}): Promise<Promotion> {
    requireFields(request, ['promoId']);
    return this.write('/promos/archive', request, options);
  }

  private write(path: string, request: unknown, options: RequestOptions): Promise<Promotion> {
    return this.httpClient.postResource<Promotion>(path, 'promo', request, {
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
