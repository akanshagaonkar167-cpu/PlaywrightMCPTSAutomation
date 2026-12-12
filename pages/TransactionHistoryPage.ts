import type { Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class TransactionHistoryPage extends BasePage {
  private get transactionHistory(): Locator {
    return this.page.locator('#transactionHistory');
  }

  async open(): Promise<void> {
    await this.clickElement(this.page.getByRole('link', { name: /Transaction History/ }));
    await this.expectVisible(this.transactionHistory);
  }

  async expectTransferInHistory(
    amount: number,
    accountNumber: string,
    transactionReference: string,
  ): Promise<void> {
    const transaction = this.transactionHistory
      .locator('.transaction-item')
      .filter({ hasText: accountNumber });

    await this.expectVisible(transaction);
    await this.expectToContainText(transaction, `-$${amount}.00`);
    await this.expectToContainText(transaction, transactionReference);
  }
}
