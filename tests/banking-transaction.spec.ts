import { randomInt } from 'node:crypto';
import { expect, test } from '@playwright/test';
import config from '../config.json';
import transferDetails from '../test-data/transfer-details.json';
import { BankingLandingPage } from '../pages/BankingLandingPage';
import { LoginPage } from '../pages/LoginPage';
import { QuickTransactionPage } from '../pages/QuickTransactionPage';
import { TransactionHistoryPage } from '../pages/TransactionHistoryPage';

test('completes a transfer and verifies it in transaction history', async ({ page }) => {
  const amount = randomInt(transferDetails.amount.min, transferDetails.amount.max + 1);
  const accountNumber = String(
    randomInt(
      transferDetails.accountNumber.min,
      transferDetails.accountNumber.max + 1,
    ),
  );
  const description = transferDetails.description;

  const loginPage = new LoginPage(page);
  const bankingLandingPage = new BankingLandingPage(page);
  const quickTransactionPage = new QuickTransactionPage(page);
  const transactionHistoryPage = new TransactionHistoryPage(page);

  await loginPage.open();
  await loginPage.login(config.username, config.password, config.appname);
  await bankingLandingPage.waitUntilLoaded();

  await bankingLandingPage.openQuickTransactions();
  await quickTransactionPage.submitTransfer(
    transferDetails.transactionType,
    amount,
    accountNumber,
    description,
  );
  await quickTransactionPage.expectTransferConfirmation(amount, accountNumber, description);
  await quickTransactionPage.confirmTransfer(amount, description);

  const transactionReference = await quickTransactionPage.getTransactionReference();
  expect(transactionReference).toMatch(/^TXN-/);

  await transactionHistoryPage.open();
  await transactionHistoryPage.expectTransferInHistory(
    amount,
    accountNumber,
    transactionReference,
  );
});
