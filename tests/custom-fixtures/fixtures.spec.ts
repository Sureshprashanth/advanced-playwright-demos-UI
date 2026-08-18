import { test, expect } from '@playwright/test';

// Define custom fixture
type CustomFixtures = {
  authenticatedPage: any;
  apiHelper: any;
};

const customTest = test.extend<CustomFixtures>({
  // Fixture 1: Pre-authenticated page
  authenticatedPage: async ({ page }, use) => {
    console.log('🔐 Setting up authenticated page...');

    await page.goto('/login');
    await page.fill('input[name="username"]', 'student');
    await page.fill('input[name="password"]', 'Password123');
    await page.click('button[type="submit"]');

    await page.waitForLoadState('networkidle');
    console.log('✅ User authenticated');

    await use(page);

    console.log('🔓 Cleaning up authenticated session...');
  },

  // Fixture 2: API helper
  apiHelper: async ({ }, use) => {
    const helper = {
      async getUser(id: number) {
        const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
        return response.json();
      },

      async createPost(userId: number, title: string, body: string) {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
          method: 'POST',
          body: JSON.stringify({ userId, title, body })
        });
        return response.json();
      }
    };

    await use(helper);
  }
});

customTest.describe('Custom Fixtures', () => {
  customTest('Use authenticated page fixture', async ({ authenticatedPage }) => {
    // Page is already authenticated
    await authenticatedPage.goto('/dashboard');

    // Verify we're on dashboard (not login page)
    const url = authenticatedPage.url();
    expect(url).not.toContain('login');
    console.log('✅ Authenticated page fixture works');
  });

  customTest('Use API helper fixture', async ({ apiHelper }) => {
    const user = await apiHelper.getUser(1);

    expect(user).toHaveProperty('id');
    expect(user.id).toBe(1);
    console.log('✅ API helper fixture works');
  });

  customTest('Combine multiple fixtures', async ({ authenticatedPage, apiHelper }) => {
    // Get user from API
    const user = await apiHelper.getUser(1);
    expect(user).toHaveProperty('name');

    // Verify on authenticated page
    await authenticatedPage.goto('/login');
    expect(authenticatedPage.url()).toContain('login');

    console.log(`✅ Combined fixtures: User ${user.name} loaded`);
  });
});

// Regular test (without custom fixtures)
test('Regular test without custom fixtures', async ({ page }) => {
  await page.goto('/login');
  await expect(page.locator('input[name="username"]')).toBeVisible();
});
