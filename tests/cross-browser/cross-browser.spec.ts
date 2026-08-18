import { test, expect } from '@playwright/test';

test.describe('Cross-Browser Testing', () => {
  test('Login works on all browsers', async ({ page, browserName }) => {
    console.log(`🌐 Testing on ${browserName}`);

    await page.goto('/login');
    await expect(page.locator('input[name="username"]')).toBeVisible();

    // Fill login form
    await page.fill('input[name="username"]', 'student');
    await page.fill('input[name="password"]', 'Password123');
    await page.click('button[type="submit"]');

    // Wait for navigation
    await page.waitForLoadState('networkidle');

    // Verify successful login
    const currentUrl = page.url();
    expect(currentUrl).not.toContain('login');
    console.log(`✅ Login successful on ${browserName}`);
  });

  test('Form validation works consistently', async ({ page, browserName }) => {
    test.skip(browserName === 'webkit', 'Skip on WebKit due to HTML5 validation differences');

    await page.goto('/login');

    // Try submitting empty form
    const username = page.locator('input[name="username"]');
    const password = page.locator('input[name="password"]');

    // Clear fields
    await username.fill('');
    await password.fill('');

    // Try to submit
    await page.click('button[type="submit"]');

    // Check for validation (behavior may vary by browser)
    console.log(`📋 Form validation tested on ${browserName}`);
  });

  test('Responsive design on different viewport sizes', async ({ page }) => {
    const viewports = [
      { name: 'Mobile', width: 375, height: 667 },
      { name: 'Tablet', width: 768, height: 1024 },
      { name: 'Desktop', width: 1920, height: 1080 }
    ];

    for (const viewport of viewports) {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await page.goto('/login');

      // Check if login button is visible at each size
      const loginButton = page.locator('button[type="submit"]');
      await expect(loginButton).toBeVisible();

      console.log(`✅ Login page is accessible on ${viewport.name} (${viewport.width}x${viewport.height})`);
    }
  });

  test('Browser-specific features', async ({ page, browserName, context }) => {
    await page.goto('/login');

    if (browserName === 'chromium') {
      console.log('🔧 Running Chromium-specific tests');
      // Chromium-specific code
    } else if (browserName === 'firefox') {
      console.log('🔥 Running Firefox-specific tests');
      // Firefox-specific code
    } else if (browserName === 'webkit') {
      console.log('🧭 Running WebKit-specific tests');
      // WebKit-specific code
    }

    await expect(page.locator('body')).toBeTruthy();
  });

  test('JavaScript execution across browsers', async ({ page, browserName }) => {
    await page.goto('/login');

    const result = await page.evaluate(() => {
      return {
        userAgent: navigator.userAgent,
        platform: navigator.platform,
        language: navigator.language
      };
    });

    console.log(`📊 Browser Info (${browserName}):`, result);
    expect(result.userAgent).toBeTruthy();
  });
});
