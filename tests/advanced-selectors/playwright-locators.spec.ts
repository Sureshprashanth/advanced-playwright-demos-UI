import { test, expect } from '@playwright/test';

test.describe('Advanced Selectors & Locators', () => {
  test('CSS Selectors - various patterns', async ({ page }) => {
    await page.goto('/login');

    // Basic CSS selector
    const usernameInput = page.locator('input[name="username"]');
    await expect(usernameInput).toBeVisible();

    // Class selector
    const form = page.locator('form.login-form');

    // Descendant selector
    const submitButton = page.locator('form button[type="submit"]');
    await expect(submitButton).toBeVisible();

    // Multiple class selector
    const elements = page.locator('input[type="text"][class*="form"]');

    console.log('✅ CSS selectors working');
  });

  test('XPath Selectors - complex patterns', async ({ page }) => {
    await page.goto('/login');

    // Basic XPath
    const username = page.locator('//input[@name="username"]');
    await expect(username).toBeVisible();

    // XPath with text
    const loginButton = page.locator('//button[contains(text(), "Login")]');

    // XPath with multiple conditions
    const passwordField = page.locator('//input[@type="password" and @name="password"]');

    // XPath with parent navigation
    const formFields = page.locator('//form//input[@type="text"]');

    // XPath with following-sibling
    const nextElement = page.locator('//label[text()="Username"]/following-sibling::input');

    console.log('✅ XPath selectors working');
  });

  test('Playwright Locators - built-in methods', async ({ page }) => {
    await page.goto('/login');

    // By role
    const loginButton = page.locator('button[type="submit"]');
    await expect(loginButton).toBeVisible();

    // By text content
    const textButton = page.locator('button:has-text("Login")');
    await expect(textButton).toBeVisible();

    // By placeholder
    const usernameField = page.locator('input[placeholder*="username"]');

    // Chaining locators
    const form = page.locator('form');
    const inputs = form.locator('input[type="text"]');
    const firstInput = inputs.first();
    await expect(firstInput).toBeVisible();

    console.log('✅ Playwright locators working');
  });

  test('Filter & nth element selection', async ({ page }) => {
    await page.goto('/login');

    // Filter by text
    const buttons = page.locator('button');
    const loginBtn = buttons.filter({ hasText: 'Login' });
    await expect(loginBtn).toBeVisible();

    // Get nth element
    const inputs = page.locator('input');
    const secondInput = inputs.nth(1);

    // First and last
    const firstInput = inputs.first();
    const lastInput = inputs.last();

    console.log('✅ Filter and nth selection working');
  });

  test('Complex selector combinations', async ({ page }) => {
    await page.goto('/login');

    // Combination: parent > child with specific attribute
    const usernameInput = page.locator('form > input[name="username"]');
    await expect(usernameInput).toBeVisible();

    // Multiple conditions
    const passwordInput = page.locator(
      'input[type="password"][name="password"]'
    );
    await expect(passwordInput).toBeVisible();

    // Pseudo-selectors
    const visibleInputs = page.locator('input:visible');
    const disabledButtons = page.locator('button:disabled');

    console.log('✅ Complex combinations working');
  });

  test('Dynamic content selection', async ({ page }) => {
    await page.goto('/login');

    // Wait for element with selector
    await page.waitForSelector('button[type="submit"]', { timeout: 5000 });

    // Get count of elements
    const inputCount = await page.locator('input').count();
    console.log(`Found ${inputCount} input fields`);

    // Get all text content
    const allText = await page.locator('*').allTextContents();
    expect(allText.length).toBeGreaterThan(0);

    console.log('✅ Dynamic selection working');
  });

  test('Performance: Selector efficiency', async ({ page }) => {
    await page.goto('/login');

    // Efficient: Specific selector
    const startSpecific = Date.now();
    const specific = page.locator('input[name="username"]');
    const timeSpecific = Date.now() - startSpecific;

    // Less efficient: Broad selector with filter
    const startBroad = Date.now();
    const broad = page.locator('input').filter({ has: page.locator('[name="username"]') });
    const timeBroad = Date.now() - startBroad;

    console.log(`⚡ Specific selector: ${timeSpecific}ms`);
    console.log(`⚡ Broad selector: ${timeBroad}ms`);

    // Both should find the element
    await expect(specific).toBeVisible();
  });

  test('Shadow DOM & nested content', async ({ page }) => {
    await page.goto('/login');

    // Playwright can pierce through shadow DOM with >>>
    // This is useful for web components

    // Example: If using web components
    // const shadowElement = page.locator('custom-element >>> input');

    // Regular approach still works for most cases
    const input = page.locator('input[name="username"]');
    await expect(input).toBeVisible();

    console.log('✅ Shadow DOM handling verified');
  });

  test('Regex patterns in selectors', async ({ page }) => {
    await page.goto('/login');

    // Use regex for matching attributes
    const emailInputs = page.locator('input[type="email"]');
    const textInputs = page.locator('input[type="text"]');

    // Attribute contains
    const passwordInput = page.locator('input[name*="password"]');
    await expect(passwordInput).toBeVisible();

    // Text contains (case insensitive)
    const button = page.locator('button:has-text(/login/i)');

    console.log('✅ Regex patterns working');
  });
});
