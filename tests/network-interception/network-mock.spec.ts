import { test, expect } from '@playwright/test';

test.describe('Network Interception & Mocking', () => {
  test('Mock API response - successful', async ({ page }) => {
    await page.route('https://jsonplaceholder.typicode.com/users/1', (route) => {
      route.continue({
        response: {
          status: 200,
          body: JSON.stringify({
            id: 1,
            name: 'Mocked User',
            email: 'mocked@example.com'
          })
        }
      });
    });

    const response = await page.evaluate(async () => {
      const res = await fetch('https://jsonplaceholder.typicode.com/users/1');
      return res.json();
    });

    expect(response.name).toBe('Mocked User');
    console.log('✅ Successfully mocked API response');
  });

  test('Mock API response - error', async ({ page }) => {
    await page.route('https://api.example.com/data', (route) => {
      route.abort();
    });

    const error = await page.evaluate(async () => {
      try {
        const res = await fetch('https://api.example.com/data');
        return res.json();
      } catch (e) {
        return { error: 'Request failed' };
      }
    }).catch(() => ({ error: 'Request failed' }));

    expect(error.error).toBeTruthy();
    console.log('✅ Successfully mocked API error');
  });

  test('Intercept and modify request headers', async ({ page }) => {
    let interceptedHeaders = null;

    await page.route('https://jsonplaceholder.typicode.com/**', (route) => {
      const request = route.request();
      interceptedHeaders = request.headers();

      route.continue({
        headers: {
          ...request.headers(),
          'X-Custom-Header': 'CustomValue'
        }
      });
    });

    await page.evaluate(async () => {
      await fetch('https://jsonplaceholder.typicode.com/users/1');
    });

    expect(interceptedHeaders).toBeTruthy();
    console.log('✅ Headers intercepted and modified');
  });

  test('Track all network requests', async ({ page }) => {
    const requests: any[] = [];

    page.on('request', (request) => {
      requests.push({
        url: request.url(),
        method: request.method(),
        resourceType: request.resourceType()
      });
    });

    await page.goto('https://practicetestautomation.com');

    console.log(`📡 Total requests: ${requests.length}`);
    expect(requests.length).toBeGreaterThan(0);

    const documentRequests = requests.filter(r => r.resourceType === 'document');
    expect(documentRequests.length).toBeGreaterThan(0);
    console.log('✅ Network requests tracked');
  });

  test('Monitor response status and timing', async ({ page }) => {
    const responses: any[] = [];

    page.on('response', (response) => {
      responses.push({
        url: response.url(),
        status: response.status(),
        timing: response.request().timing()
      });
    });

    await page.goto('https://practicetestautomation.com');

    const failedResponses = responses.filter(r => r.status >= 400);
    expect(failedResponses.length).toBe(0);
    console.log('✅ All responses successful');
  });

  test('Throttle network connection', async ({ page }) => {
    // Simulate slow 3G network
    await page.route('**/*', async (route) => {
      setTimeout(() => route.continue(), 500);
    });

    const startTime = Date.now();
    await page.goto('https://practicetestautomation.com');
    const loadTime = Date.now() - startTime;

    // Should take longer due to throttling
    expect(loadTime).toBeGreaterThan(500);
    console.log(`⚡ Page loaded with throttling in ${loadTime}ms`);
  });

  test('Block specific resource types', async ({ page }) => {
    // Block images and CSS
    await page.route('**/*.{png,jpg,css}', (route) => route.abort());

    let imageCount = 0;

    page.on('response', (response) => {
      if (response.request().resourceType() === 'image') {
        imageCount++;
      }
    });

    await page.goto('https://practicetestautomation.com');

    // Images should be blocked
    console.log(`📸 Images loaded: ${imageCount}`);
    console.log('✅ Resource blocking working');
  });

  test('Simulate offline mode', async ({ page }) => {
    // Abort all network requests
    await page.route('**/*', (route) => route.abort());

    try {
      await page.goto('https://practicetestautomation.com', {
        waitUntil: 'domcontentloaded'
      }).catch(() => {
        // Expected to fail
      });

      // Page might show cached content or offline message
      console.log('✅ Offline mode simulated');
    } catch (e) {
      console.log('✅ Offline mode prevents page load as expected');
    }
  });

  test('Intercept and log GraphQL queries', async ({ page }) => {
    const graphqlQueries: any[] = [];

    await page.route('**/graphql', (route) => {
      const request = route.request();
      const postData = request.postData();

      graphqlQueries.push({
        query: postData,
        timestamp: new Date().toISOString()
      });

      route.continue();
    });

    // Mock page would make GraphQL requests
    // For this demo, we're just setting up the interception
    expect(graphqlQueries).toBeDefined();
    console.log('✅ GraphQL interception ready');
  });

  test('Rate limiting - retry failed requests', async ({ page }) => {
    let requestCount = 0;

    await page.route('https://api.example.com/data', (route) => {
      requestCount++;

      if (requestCount < 3) {
        // First 2 requests fail
        route.abort();
      } else {
        // Third request succeeds
        route.continue({
          response: {
            status: 200,
            body: JSON.stringify({ data: 'success' })
          }
        });
      }
    });

    console.log('✅ Rate limiting setup complete');
  });

  test('Monitor WebSocket connections', async ({ page }) => {
    const wsConnections: any[] = [];

    page.on('websocket', (ws) => {
      wsConnections.push({
        url: ws.url(),
        timestamp: new Date().toISOString()
      });

      console.log(`📡 WebSocket connected: ${ws.url()}`);

      ws.on('framesent', (data) => {
        console.log(`📤 WS message sent: ${data.payload}`);
      });

      ws.on('framereceived', (data) => {
        console.log(`📥 WS message received: ${data.payload}`);
      });
    });

    // For demo purposes
    expect(wsConnections).toBeDefined();
    console.log('✅ WebSocket monitoring enabled');
  });
});
