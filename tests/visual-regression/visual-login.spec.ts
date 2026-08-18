import { test, expect } from '@playwright/test';

test.describe('Visual Regression - Login Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
    await page.waitForLoadState('networkidle');
  });

  test('Visual: Login page baseline snapshot', async ({ page }) => {
    await expect(page).toHaveScreenshot('login-page-baseline.png', {
      fullPage: true,
      maxDiffPixels: 100,
    });
  });

  test('Visual: Login form components', async ({ page }) => {
    const loginForm = page.locator('form');
    await expect(loginForm).toHaveScreenshot('login-form.png');
  });

  test('Visual: Username input field', async ({ page }) => {
    const usernameInput = page.locator('input[name="username"]');
    await expect(usernameInput).toHaveScreenshot('username-field.png');
  });

  test('Visual: Error message state', async ({ page }) => {
    await page.fill('input[name="username"]', 'invalid');
    await page.fill('input[name="password"]', 'wrong');
    await page.click('button[type="submit"]');

    await page.waitForTimeout(1000);
    await expect(page).toHaveScreenshot('login-error-state.png');
  });

  test('Visual: Mobile responsive', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await expect(page).toHaveScreenshot('login-mobile.png');
  });

  test('Visual: Tablet responsive', async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    await expect(page).toHaveScreenshot('login-tablet.png');
  });
});
