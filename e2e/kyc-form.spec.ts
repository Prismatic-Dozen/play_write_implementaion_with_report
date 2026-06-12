import { expect, test } from '@playwright/test';

async function choosePrimeSelect(page: import('@playwright/test').Page, testId: string, option: string) {
  await page.getByTestId(testId).click();
  await page.getByRole('option', { name: option }).click();
}

test('fills KYC form and generates a PDF preview', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { name: 'Customer KYC Application' })).toBeVisible();

  await page.getByLabel('Full name').fill('Asha Mehta');
  await page.getByLabel('Customer ID / CIF').fill('CIF123456');
  await page.getByLabel('Date of birth').fill('1992-05-18');
  await page.keyboard.press('Escape');
  await choosePrimeSelect(page, 'gender-select', 'Female');
  await page.getByLabel('Mobile number').fill('9876543210');
  await page.getByLabel('Email address').fill('asha.mehta@example.com');
  await page.getByLabel('Residential address').fill('12 MG Road, Near SBI Main Branch');
  await page.getByLabel('City').fill('Mumbai');
  await page.getByLabel('State').fill('Maharashtra');
  await page.getByLabel('PIN code').fill('400001');
  await page.getByRole('button', { name: 'Continue' }).click();

  await choosePrimeSelect(page, 'occupation-select', 'Salaried');
  await choosePrimeSelect(page, 'income-select', 'INR 5 lakh to 10 lakh');
  await page.getByLabel('Tax residency').fill('India');
  await page.getByLabel('PAN number').fill('ABCDE1234F');
  await page.getByLabel('Aadhaar number').fill('123456789012');
  await choosePrimeSelect(page, 'purpose-select', 'Savings');
  await choosePrimeSelect(page, 'pep-select', 'No');
  await page.getByLabel('Nominee name').fill('Ravi Mehta');
  await page.getByRole('button', { name: 'Continue' }).click();

  await page.getByTestId('declaration-checkbox').getByRole('checkbox').check();
  await page.getByRole('button', { name: 'Save and create PDF' }).click();

  await expect(page.getByTestId('pdf-panel')).toBeVisible();
  await expect(page.getByText('Asha Mehta KYC copy')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Download PDF' })).toBeEnabled();
});
