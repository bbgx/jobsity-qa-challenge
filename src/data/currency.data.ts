export const currencies = [
  'Australia (dollar)',
  'Canada (dollar)',
  'Switzerland (franc)',
  'China (yuan)',
  'Denmark (krone)',
  'Eurozone (euro)',
  'Great Britain (pound)',
  'Hong Kong (dollar)',
  'Japan (yen)',
  'Mexico (peso)',
  'Norway (krone)',
  'New Zealand (dollar)',
  'Sweden (krona)',
  'Singapore (dollar)',
  'Thailand (baht)',
] as const;

export const currencyPurchaseData = {
  currency: 'Eurozone (euro)',
  amount: '500',
  conversionType: 'USD' as const,
};
