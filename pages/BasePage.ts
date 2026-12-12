import { expect, type Locator, type Page } from '@playwright/test';

export class BasePage {
  constructor(protected readonly page: Page) {}

  protected async navigateTo(url: string): Promise<void> {
    await this.page.goto(url);
  }

  protected async clickElement(locator: Locator): Promise<void> {
    await locator.click();
  }

  protected async fillField(locator: Locator, value: string): Promise<void> {
    await locator.fill(value);
  }

  protected async selectOption(locator: Locator, label: string): Promise<void> {
    await locator.selectOption({ label });
  }

  protected async expectTitle(title: string | RegExp): Promise<void> {
    await expect(this.page).toHaveTitle(title);
  }

  protected async expectVisible(locator: Locator): Promise<void> {
    await expect(locator).toBeVisible();
  }

  protected async expectText(locator: Locator, text: string): Promise<void> {
    await expect(locator).toHaveText(text);
  }

  protected async expectToContainText(locator: Locator, text: string): Promise<void> {
    await expect(locator).toContainText(text);
  }

  protected async getText(locator: Locator): Promise<string> {
    return (await locator.innerText()).trim();
  }
}
