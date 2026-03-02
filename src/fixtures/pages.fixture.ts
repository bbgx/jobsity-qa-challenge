import { type Page } from '@playwright/test';
import {
  HomePage,
  LoginPage,
  ForgotPasswordPage,
  FeedbackPage,
  SearchResultsPage,
  BankingSidebarComponent,
  AccountSummaryPage,
  AccountActivityPage,
  TransferFundsPage,
  PayBillsPage,
  ForeignCurrencyPage,
  OnlineStatementsPage,
} from '../pages';

export type PageFixtures = {
  homePage: HomePage;
  loginPage: LoginPage;
  forgotPasswordPage: ForgotPasswordPage;
  feedbackPage: FeedbackPage;
  searchResultsPage: SearchResultsPage;
  bankingSidebar: BankingSidebarComponent;
  accountSummaryPage: AccountSummaryPage;
  accountActivityPage: AccountActivityPage;
  transferFundsPage: TransferFundsPage;
  payBillsPage: PayBillsPage;
  foreignCurrencyPage: ForeignCurrencyPage;
  onlineStatementsPage: OnlineStatementsPage;
};

export function createPageFixtures(page: Page): PageFixtures {
  return {
    homePage: new HomePage(page),
    loginPage: new LoginPage(page),
    forgotPasswordPage: new ForgotPasswordPage(page),
    feedbackPage: new FeedbackPage(page),
    searchResultsPage: new SearchResultsPage(page),
    bankingSidebar: new BankingSidebarComponent(page),
    accountSummaryPage: new AccountSummaryPage(page),
    accountActivityPage: new AccountActivityPage(page),
    transferFundsPage: new TransferFundsPage(page),
    payBillsPage: new PayBillsPage(page),
    foreignCurrencyPage: new ForeignCurrencyPage(page),
    onlineStatementsPage: new OnlineStatementsPage(page),
  };
}
