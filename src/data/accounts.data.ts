export const accountTypes = {
  savings: 'Savings',
  checking: 'Checking',
  loan: 'Loan',
  creditCard: 'Credit Card',
  brokerage: 'Brokerage',
} as const;

export const expectedBalances = {
  savings1: '$1000',
  savings2: '$1548',
  brokerage: '$197',
  checking: '$-500.2',
  creditCard: '$-265',
  loan: '$780',
} as const;

export const creditCards = {
  checking: 'VISA 4485-5368-3381-1879',
  creditCard: 'VISA 4716-9811-6719-3943',
} as const;

export const transactionSearchData = {
  description: 'ONLINE',
  type: 'Deposit',
} as const;

export const accountNames = {
  savings: 'Savings',
  checking: 'Checking',
  brokerage: 'Brokerage',
} as const;
