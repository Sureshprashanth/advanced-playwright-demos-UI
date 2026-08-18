import { Page } from '@playwright/test';

export class PerformanceHelper {
  static async getMetrics(page: Page) {
    return await page.evaluate(() => {
      const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
      const paint = performance.getEntriesByType('paint');

      return {
        navigation: {
          domInteractive: navigation.domInteractive,
          domContentLoaded: navigation.domContentLoadedEventEnd - navigation.domContentLoadedEventStart,
          loadComplete: navigation.loadEventEnd - navigation.loadEventStart,
          domContentLoadedEventStart: navigation.domContentLoadedEventStart,
          domContentLoadedEventEnd: navigation.domContentLoadedEventEnd
        },
        paint: {
          firstPaint: paint.find(p => p.name === 'first-paint')?.startTime || 0,
          firstContentfulPaint: paint.find(p => p.name === 'first-contentful-paint')?.startTime || 0
        },
        timings: {
          pageLoadTime: navigation.loadEventEnd - navigation.fetchStart,
          domReadyTime: navigation.domContentLoadedEventEnd - navigation.fetchStart
        }
      };
    });
  }

  static async checkAccessibility(page: Page) {
    return await page.evaluate(() => {
      const images = document.querySelectorAll('img');
      const missingAlt = Array.from(images).filter(img => !img.getAttribute('alt')).length;

      const buttons = document.querySelectorAll('button');
      const nonAccessibleButtons = Array.from(buttons).filter(btn => !btn.textContent?.trim()).length;

      return {
        totalImages: images.length,
        imagesWithoutAlt: missingAlt,
        totalButtons: buttons.length,
        nonAccessibleButtons,
        accessibilityScore: Math.round(((images.length - missingAlt) / images.length) * 100) || 100
      };
    });
  }

  static async getResourceMetrics(page: Page) {
    return await page.evaluate(() => {
      const resources = performance.getEntriesByType('resource') as PerformanceResourceTiming[];

      return {
        totalResources: resources.length,
        byType: {
          scripts: resources.filter(r => r.initiatorType === 'script').length,
          stylesheets: resources.filter(r => r.initiatorType === 'link').length,
          images: resources.filter(r => r.initiatorType === 'img').length,
          fetch: resources.filter(r => r.initiatorType === 'fetch').length
        },
        slowestResources: resources
          .sort((a, b) => b.duration - a.duration)
          .slice(0, 5)
          .map(r => ({
            name: r.name.split('/').pop(),
            duration: r.duration.toFixed(2),
            size: r.transferSize
          }))
      };
    });
  }
}

export class DataGenerator {
  static generateRandomString(length: number): string {
    return Math.random().toString(36).substring(2, length + 2);
  }

  static generateEmail(): string {
    return `user_${this.generateRandomString(8)}@example.com`;
  }

  static generateUsername(): string {
    return `user_${this.generateRandomString(8)}`;
  }

  static generatePassword(): string {
    return `Pass${this.generateRandomString(8)}123!`;
  }
}
