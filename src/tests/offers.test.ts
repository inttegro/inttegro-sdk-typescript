import { beforeEach, describe, expect, it, vi } from 'vitest';

import { HttpClient } from '../http-client';
import { Coupons } from '../resources/coupons';
import { Discounts } from '../resources/discounts';
import { Promotions } from '../resources/promotions';

describe('offer resources', () => {
  let httpClient: HttpClient;

  beforeEach(() => {
    httpClient = new HttpClient({ apiKey: 'test' });
  });

  it('uses the coupon contract and unwraps coupon responses', async () => {
    const coupons = new Coupons(httpClient);
    const response = { coupon: { id: 'cpn_123' }, page: { number: 1, coupons: [] } };
    const post = vi.spyOn(httpClient, 'post').mockResolvedValue(response);

    const coupon = await coupons.create(
      {
        code: 'WELCOME10',
        profile: { name: 'Welcome offer' },
        benefits: [{ type: 'percent_off', percentOff: { percentage: '10' } }],
        promoDefaults: { duration: { value: 30, unit: 'day' } },
      },
      { idempotencyKey: 'idem_coupon' }
    );
    await coupons.lookup({ couponId: 'cpn_123' });
    await coupons.page({ pageNumber: 1, pageSize: 25 });
    await coupons.archive({ couponId: 'cpn_123' });

    expect(coupon).toEqual(response.coupon);
    expect(post).toHaveBeenCalledWith(
      '/coupons/create',
      expect.objectContaining({ code: 'WELCOME10' }),
      { headers: { 'Idempotency-Key': 'idem_coupon' } }
    );
    expect(post).toHaveBeenCalledWith('/coupons/lookup', { couponId: 'cpn_123' });
    expect(post).toHaveBeenCalledWith('/coupons/page', { pageNumber: 1, pageSize: 25 });
    expect(post).toHaveBeenCalledWith('/coupons/archive', { couponId: 'cpn_123' }, { headers: {} });
  });

  it('uses the discount contract and unwraps discount responses', async () => {
    const discounts = new Discounts(httpClient);
    const response = { discount: { id: 'dsc_123' } };
    const post = vi.spyOn(httpClient, 'post').mockResolvedValue(response);

    const discount = await discounts.create({
      profile: { name: 'Launch discount' },
      conditions: [],
      appliesTo: [{ type: 'order' }],
      benefit: { type: 'percent_off', percentOff: { percentage: '10' } },
    });
    await discounts.update({
      discountId: 'dsc_123',
      assignCatalogTarget: { type: 'product', id: 'prod_123' },
    });

    expect(discount).toEqual(response.discount);
    expect(post).toHaveBeenCalledWith(
      '/discounts/create',
      expect.objectContaining({ appliesTo: [{ type: 'order' }] }),
      { headers: {} }
    );
    expect(post).toHaveBeenCalledWith(
      '/discounts/update',
      expect.objectContaining({ discountId: 'dsc_123' }),
      { headers: {} }
    );
  });

  it('uses the promos routes for the promotions resource', async () => {
    const promotions = new Promotions(httpClient);
    const response = {
      promo: { id: 'prm_123' },
      page: { number: 1, size: 25, promos: [], coupons: [], discounts: [] },
    };
    const post = vi.spyOn(httpClient, 'post').mockResolvedValue(response);

    const promotion = await promotions.create({
      type: 'coupon',
      coupon: { id: 'cpn_123' },
      profile: { name: 'Welcome campaign' },
      schedule: { startsAt: '2026-12-03T10:00:00Z', visibility: 'public' },
      activation: { mode: 'automatic' },
      priority: 100,
    });
    await promotions.adjustSchedule({
      promoId: 'prm_123',
      endsAt: '2026-12-31T23:59:59Z',
      reason: 'Extended campaign',
    });
    await promotions.activate({ promoId: 'prm_123' });
    const page = await promotions.page({ pageNumber: 1, pageSize: 25, includeTargets: true });

    expect(promotion).toEqual(response.promo);
    expect(page).toEqual(response.page);
    expect(post).toHaveBeenCalledWith(
      '/promos/create',
      expect.objectContaining({ type: 'coupon', coupon: { id: 'cpn_123' } }),
      { headers: {} }
    );
    expect(post).toHaveBeenCalledWith(
      '/promos/adjust_schedule',
      expect.objectContaining({ promoId: 'prm_123' }),
      { headers: {} }
    );
    expect(post).toHaveBeenCalledWith('/promos/activate', { promoId: 'prm_123' }, { headers: {} });
    expect(post).toHaveBeenCalledWith('/promos/page', {
      pageNumber: 1,
      pageSize: 25,
      includeTargets: true,
    });
  });

  it('validates required identifiers before making a request', async () => {
    await expect(new Coupons(httpClient).lookup({} as never)).rejects.toThrow('Validation failed');
    await expect(new Discounts(httpClient).archive({} as never)).rejects.toThrow(
      'Validation failed'
    );
    await expect(
      new Promotions(httpClient).adjustSchedule({ promoId: '' } as never)
    ).rejects.toThrow('Validation failed');
  });
});
