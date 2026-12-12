import type { Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class QuickTransactionPage extends BasePage {
  private get transactionSection(): Locator {
    return this.page.locator('#transactions-section');
  }

  private get confirmationSection(): Locator {
    return this.page.locator('#confirmation-section');
  }

  private get successSection(): Locator {
    return this.page.locator('#success-section');
  }

  async submitTransfer(
    transactionType: string,
    amount: number,
    accountNumber: string,
    description: string,
  ): Promise<void> {
    await this.selectOption(this.page.locator('#transactionType'), transactionType);
    await this.fillField(this.page.locator('#transactionAmount'), String(amount));
    await this.fillField(this.page.locator('#transferAccount'), accountNumber);
    await this.fillField(this.page.locator('#transactionDescription'), description);
    await this.clickElement(
      this.transactionSection.getByRole('button', { name: 'Submit' }),
    );
    await this.expectVisible(this.confirmationSection);
  }

  async expectTransferConfirmation(
    amount: number,
    accountNumber: string,
    description: string,
  ): Promise<void> {
    await this.expectText(this.page.locator('#confirmType'), 'Transfer');
    await this.expectText(this.page.locator('#confirmAmount'), `$${amount}.00`);
    await this.expectText(this.page.locator('#confirmDescription'), description);
    await this.expectText(this.page.locator('#confirmTransferAccount'), accountNumber);
  }

  async confirmTransfer(amount: number, description: string): Promise<void> {
    await this.clickElement(
      this.confirmationSection.getByRole('button', { name: 'Confirm' }),
    );
    await this.expectVisible(this.successSection);
    await this.expectText(this.page.locator('#successAmount'), `$${amount}.00`);
    await this.expectText(this.page.locator('#successDescription'), description);
  }

  async getTransactionReference(): Promise<string> {
    return this.getText(this.page.locator('#successReference'));
  }
}
