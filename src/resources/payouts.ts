import { HttpClient } from '../http-client';
import {
  CancelPayoutRequest,
  LookupPayoutRequest,
  PagePayoutsRequest,
  Payout,
  PayoutPage,
  PayoutSettingsLookup,
  PayoutSettingsMutation,
  ResourceSearchPage,
  ResourceSearchRequest,
  SchedulePayoutRequest,
  SetPayoutBTAgingSpecRequest,
  SetPayoutDestinationsRequest,
  SetPayoutLimitsRequest,
} from '../types';
import { throwIfValidationErrors, validateRequired } from '../utils/validation';

export class Payouts {
  constructor(private httpClient: HttpClient) {}

  async setDestinations(request: SetPayoutDestinationsRequest): Promise<PayoutSettingsMutation> {
    const errors = validateRequired(request as unknown as Record<string, unknown>, [
      'destinations',
    ]);
    throwIfValidationErrors(errors);

    return this.httpClient.postResource<PayoutSettingsMutation>(
      '/payouts/set_destinations',
      'settings',
      request
    );
  }

  /**
   * Updates the inclusive payout amount range for GHS.
   *
   * Amounts are integral minor units, so `25000` represents GHS 250.00. The
   * minimum must not exceed the maximum, and both values must be permitted by
   * the application's operating policy. Returns the effective payout settings.
   */
  async setLimits(request: SetPayoutLimitsRequest): Promise<PayoutSettingsMutation> {
    return this.httpClient.postResource<PayoutSettingsMutation>(
      '/payouts/set_limits',
      'settings',
      request
    );
  }

  /**
   * Selects when balance transactions become eligible for future payouts.
   *
   * The selected canonical rule must be permitted by the application's
   * operating policy. Changing it does not rewrite payouts that have already
   * been created. Returns the effective payout settings.
   */
  async setBTAgingSpec(request: SetPayoutBTAgingSpecRequest): Promise<PayoutSettingsMutation> {
    return this.httpClient.postResource<PayoutSettingsMutation>(
      '/payouts/set_bt_aging_spec',
      'settings',
      request
    );
  }

  async settings(): Promise<PayoutSettingsLookup> {
    return this.httpClient.postResource<PayoutSettingsLookup>('/payouts/settings', 'settings', {});
  }

  async disableAutomatic(): Promise<PayoutSettingsMutation> {
    return this.httpClient.postResource<PayoutSettingsMutation>('/payouts/disable', 'settings', {});
  }

  async enableAutomatic(): Promise<PayoutSettingsMutation> {
    return this.httpClient.postResource<PayoutSettingsMutation>('/payouts/enable', 'settings', {});
  }

  async enableFX(): Promise<PayoutSettingsMutation> {
    return this.httpClient.postResource<PayoutSettingsMutation>(
      '/payouts/enable_fx',
      'settings',
      {}
    );
  }

  async disableFX(): Promise<PayoutSettingsMutation> {
    return this.httpClient.postResource<PayoutSettingsMutation>(
      '/payouts/disable_fx',
      'settings',
      {}
    );
  }

  async page(request: PagePayoutsRequest): Promise<PayoutPage> {
    const errors = validateRequired(request as unknown as Record<string, unknown>, ['pageNumber']);
    throwIfValidationErrors(errors);
    return this.httpClient.postResource<PayoutPage>('/payouts/page', 'page', request);
  }

  async search(request: ResourceSearchRequest): Promise<ResourceSearchPage> {
    return this.httpClient.postResource<ResourceSearchPage>('/payouts/search', 'search', request);
  }

  async schedule(request: SchedulePayoutRequest): Promise<Payout> {
    const errors = validateRequired(request as unknown as Record<string, unknown>, [
      'destinationId',
      'reference',
    ]);
    throwIfValidationErrors(errors);

    return this.httpClient.postResource<Payout>('/payouts/schedule', 'payout', request);
  }

  async lookup(request: LookupPayoutRequest): Promise<Payout> {
    const errors = validateRequired(request as unknown as Record<string, unknown>, ['payoutId']);
    throwIfValidationErrors(errors);

    return this.httpClient.postResource<Payout>('/payouts/lookup', 'payout', request);
  }

  async cancel(request: CancelPayoutRequest): Promise<Payout> {
    const errors = validateRequired(request as unknown as Record<string, unknown>, ['payoutId']);
    throwIfValidationErrors(errors);
    return this.httpClient.postResource<Payout>('/payouts/cancel', 'payout', request);
  }
}
