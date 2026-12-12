import type { Locator } from '@playwright/test';
import config from '../config.json';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  private get usernameField(): Locator {
    return this.page.getByRole('textbox', { name: 'Username' });
  }

  private get passwordField(): Locator {
    return this.page.getByRole('textbox', { name: 'Password' });
  }

  private get appNameSelect(): Locator {
    return this.page.getByLabel('App Name:');
  }

  async open(): Promise<void> {
    await this.navigateTo(config.url);
    await this.expectTitle(/Testers Talk/);
  }

  async login(username: string, password: string, appName: string): Promise<void> {
    await this.fillField(this.usernameField, username);
    await this.fillField(this.passwordField, password);
    await this.selectOption(this.appNameSelect, appName);
    await this.clickElement(this.page.getByRole('button', { name: 'Login' }));
  }
}
