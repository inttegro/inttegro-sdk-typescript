import type { MobileMoneyNetwork } from './payment-methods';

export const Types = { MobileMoney: 'mobile_money' } as const;
export type Type = (typeof Types)[keyof typeof Types];

export interface MobileMoney {
  id?: string;
  accountNumber: string;
  network: MobileMoneyNetwork;
}

export interface Wallet {
  type: Type;
  mobileMoney?: MobileMoney;
}
