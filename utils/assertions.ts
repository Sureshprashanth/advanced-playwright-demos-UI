import { Page, expect, Locator } from '@playwright/test';

export class CustomAssertions {
  static async expectUrlContains(page: Page, text: string) {
    const url = page.url();
    expect(url).toContain(text);
  }

  static async expectElementCount(locator: Locator, count: number) {
    const actualCount = await locator.count();
    expect(actualCount).toBe(count);
  }

  static async expectAllVisible(locators: Locator[]) {
    for (const locator of locators) {
      await expect(locator).toBeVisible();
    }
  }

  static async expectNoneVisible(locators: Locator[]) {
    for (const locator of locators) {
      await expect(locator).not.toBeVisible();
    }
  }

  static async expectAttributeValue(locator: Locator, attribute: string, value: string) {
    const actualValue = await locator.getAttribute(attribute);
    expect(actualValue).toBe(value);
  }

  static async expectAttributeContains(locator: Locator, attribute: string, value: string) {
    const actualValue = await locator.getAttribute(attribute);
    expect(actualValue).toContain(value);
  }

  static async expectTextMatches(locator: Locator, regex: RegExp) {
    const text = await locator.textContent();
    expect(text).toMatch(regex);
  }

  static async expectValidEmail(email: string) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    expect(email).toMatch(emailRegex);
  }

  static async expectValidUrl(url: string) {
    const urlRegex = /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/;
    expect(url).toMatch(urlRegex);
  }
}
