import type { Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class BankingLandingPage extends BasePage {
  private get applicationHeading(): Locator {
    return this.page.getByRole('heading', { name: /Sample Banking Application/ });
  }

  async waitUntilLoaded(): Promise<void> {
    await this.expectTitle('Banking Project Demo - Testers Talk');
    await this.expectVisible(this.applicationHeading);
  }

  async openQuickTransactions(): Promise<void> {
    await this.clickElement(this.page.getByRole('link', { name: /Quick Transactions/ }));
    await this.expectVisible(this.page.locator('#transactions-section'));
  }
}
