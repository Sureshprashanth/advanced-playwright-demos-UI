import { test as base, Page } from '@playwright/test';

type AuthFixtures = {
  authenticatedPage: Page;
};

export const test = base.extend<AuthFixtures>({
  authenticatedPage: async ({ page }, use) => {
    // Setup: Log in before test
    await page.goto('/login');

    await page.fill('input[name="username"]', 'student');
    await page.fill('input[name="password"]', 'Password123');
    await page.click('button[type="submit"]');

    // Wait for navigation after login
    await page.waitForLoadState('networkidle');

    // Use the authenticated page in tests
    await use(page);

    // Teardown: Log out after test
    await page.click('text=Logout', { timeout: 5000 }).catch(() => {
      // Logout button might not exist in all scenarios
    });
  },
});

export { expect } from '@playwright/test';
