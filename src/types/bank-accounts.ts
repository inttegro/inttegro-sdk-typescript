export const Types = { GhanaBankAccount: 'ghana_bank_account' } as const;
export type Type = (typeof Types)[keyof typeof Types];

export interface OwnerAddress {
  id?: string;
  applicationId?: string;
  name: string;
  phone?: string;
  line1: string;
  line2?: string;
  city: string;
  region: string;
  postCode?: string;
  country: string;
}

export interface Owner {
  name: string;
  address: OwnerAddress;
}

export interface GhanaBankAccount {
  bankName?: string;
  branch?: string;
  number: string;
  sortCode?: string;
  swiftCode?: string;
  holder?: Owner;
}

export interface BankAccount {
  id?: string;
  type: Type;
  ghanaBankAccount?: GhanaBankAccount;
}
