import { test, expect } from '@playwright/test';

test.describe('Performance Testing', () => {
  test('Performance: Measure page load time', async ({ page }) => {
    const startTime = Date.now();

    await page.goto('/login');
    await page.waitForLoadState('networkidle');

    const loadTime = Date.now() - startTime;

    console.log(`⚡ Login page loaded in ${loadTime}ms`);
    expect(loadTime).toBeLessThan(5000); // 5 second threshold
  });

  test('Performance: Measure API response time', async ({ page, request }) => {
    const startTime = Date.now();

    const response = await request.get('https://jsonplaceholder.typicode.com/users/1');

    const responseTime = Date.now() - startTime;

    console.log(`📡 API response time: ${responseTime}ms`);
    expect(responseTime).toBeLessThan(2000); // 2 second threshold
    expect(response.status()).toBe(200);
  });

  test('Performance: Measure element interaction time', async ({ page }) => {
    await page.goto('/login');

    const startTime = Date.now();

    // Simulate user interaction
    await page.fill('input[name="username"]', 'student');
    await page.fill('input[name="password"]', 'Password123');

    const interactionTime = Date.now() - startTime;

    console.log(`⚙️ Interaction time: ${interactionTime}ms`);
    expect(interactionTime).toBeLessThan(1000);
  });

  test('Performance: Collect performance metrics', async ({ page }) => {
    await page.goto('/login');

    const metrics = await page.evaluate(() => {
      const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
      return {
        domContentLoaded: navigation.domContentLoadedEventEnd - navigation.domContentLoadedEventStart,
        loadComplete: navigation.loadEventEnd - navigation.loadEventStart,
        domInteractive: navigation.domInteractive - navigation.fetchStart,
        firstPaint: performance.getEntriesByName('first-paint')[0]?.startTime || 0,
        firstContentfulPaint: performance.getEntriesByName('first-contentful-paint')[0]?.startTime || 0,
      };
    });

    console.log('📊 Performance Metrics:', metrics);

    expect(metrics.domContentLoaded).toBeLessThan(3000);
    expect(metrics.loadComplete).toBeLessThan(5000);
  });

  test('Performance: Network requests monitoring', async ({ page }) => {
    const requests: any[] = [];

    page.on('request', request => {
      requests.push({
        url: request.url(),
        method: request.method(),
        timestamp: Date.now()
      });
    });

    await page.goto('/login');
    await page.waitForLoadState('networkidle');

    console.log(`📡 Total network requests: ${requests.length}`);
    console.log(`🔗 Unique domains: ${new Set(
      requests.map(r => new URL(r.url).hostname)
    ).size}`);

    expect(requests.length).toBeGreaterThan(0);
  });

  test('Performance: Resource sizes', async ({ page }) => {
    const resources: any[] = [];

    page.on('response', response => {
      if (response.request().resourceType() !== 'document') {
        resources.push({
          url: response.url(),
          size: response.headers()['content-length'] || 'unknown',
          status: response.status()
        });
      }
    });

    await page.goto('/login');
    await page.waitForLoadState('networkidle');

    console.log(`📦 Resources loaded: ${resources.length}`);
    const totalSize = resources.reduce((sum, r) => {
      const size = parseInt(r.size) || 0;
      return sum + size;
    }, 0);

    console.log(`📊 Total size: ${(totalSize / 1024).toFixed(2)} KB`);
  });

  test('Performance: Memory usage', async ({ page }) => {
    const before = await page.evaluate(() => {
      return (performance as any).memory?.usedJSHeapSize || 0;
    });

    await page.goto('/login');
    await page.waitForLoadState('networkidle');

    const after = await page.evaluate(() => {
      return (performance as any).memory?.usedJSHeapSize || 0;
    });

    const memoryIncrease = (after - before) / 1024 / 1024; // Convert to MB
    console.log(`💾 Memory increase: ${memoryIncrease.toFixed(2)} MB`);
  });
});
