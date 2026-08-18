import { test, expect } from '@playwright/test';

// Test data
const loginTestData = [
  {
    username: 'student',
    password: 'Password123',
    shouldSucceed: true,
    description: 'Valid credentials'
  },
  {
    username: 'invalid_user',
    password: 'WrongPassword',
    shouldSucceed: false,
    description: 'Invalid credentials'
  },
  {
    username: '',
    password: '',
    shouldSucceed: false,
    description: 'Empty fields'
  }
];

const searchTestData = [
  { query: 'Playwright', expectedResults: true },
  { query: 'E2E Testing', expectedResults: true },
  { query: 'xyz123randomstring', expectedResults: false }
];

const userFormData = [
  {
    firstName: 'John',
    lastName: 'Doe',
    email: 'john@example.com',
    expectedSuccess: true
  },
  {
    firstName: 'Jane',
    lastName: 'Smith',
    email: 'jane@example.com',
    expectedSuccess: true
  },
  {
    firstName: '',
    lastName: 'NoFirst',
    email: 'invalid@example.com',
    expectedSuccess: false
  }
];

test.describe('Data-Driven Testing', () => {
  test.describe('Login with multiple credentials', () => {
    loginTestData.forEach((testCase) => {
      test(`Login: ${testCase.description}`, async ({ page }) => {
        await page.goto('/login');

        await page.fill('input[name="username"]', testCase.username);
        await page.fill('input[name="password"]', testCase.password);
        await page.click('button[type="submit"]');

        await page.waitForTimeout(1000);

        if (testCase.shouldSucceed) {
          const url = page.url();
          expect(url).not.toContain('login');
          console.log(`✅ ${testCase.description}: Login successful`);
        } else {
          // Should still be on login page
          const url = page.url();
          expect(url).toContain('login');
          console.log(`✅ ${testCase.description}: Login blocked as expected`);
        }
      });
    });
  });

  test.describe('Search functionality with various queries', () => {
    searchTestData.forEach((testCase) => {
      test(`Search for "${testCase.query}"`, async ({ page }) => {
        // This is a mock test since practicetestautomation.com may not have a search
        console.log(`🔍 Testing search query: "${testCase.query}"`);
        console.log(`Expected results: ${testCase.expectedResults ? 'Yes' : 'No'}`);

        // In real scenario, you would:
        // 1. Navigate to search page
        // 2. Enter search query
        // 3. Verify results
        expect(testCase.query.length).toBeGreaterThan(0);
      });
    });
  });

  test.describe('User form registration with different data', () => {
    userFormData.forEach((userData) => {
      test(`Register user: ${userData.firstName || '(Empty)'} ${userData.lastName}`, async ({ page }) => {
        console.log(`👤 Testing user registration for: ${userData.firstName} ${userData.lastName}`);

        // Mock form submission
        const isValid = userData.firstName && userData.lastName && userData.email;
        expect(isValid).toBe(userData.expectedSuccess);

        console.log(`✅ Validation result matches expectation`);
      });
    });
  });

  test.describe('Parameterized performance tests', () => {
    const performanceTestCases = [
      { url: '/login', maxLoadTime: 3000 },
      { url: '/', maxLoadTime: 5000 }
    ];

    performanceTestCases.forEach((testCase) => {
      test(`Performance: ${testCase.url} should load under ${testCase.maxLoadTime}ms`, async ({ page }) => {
        const startTime = Date.now();
        await page.goto(testCase.url, { waitUntil: 'domcontentloaded' });
        const loadTime = Date.now() - startTime;

        console.log(`⚡ ${testCase.url} loaded in ${loadTime}ms`);
        expect(loadTime).toBeLessThan(testCase.maxLoadTime);
      });
    });
  });

  test.describe('Cross-product data combinations', () => {
    const browsers = ['chromium', 'firefox'];
    const userTypes = ['admin', 'user'];

    browsers.forEach((browser) => {
      userTypes.forEach((userType) => {
        test.skip(true, `Cross-product: ${browser} - ${userType}`);
        // Skipped for demo purposes
      });
    });
  });

  test('Table-driven test with inline data', async ({ page }) => {
    const testCases = [
      { input: 'abc', expected: 'ABC' },
      { input: 'XYZ', expected: 'XYZ' },
      { input: '123', expected: '123' }
    ];

    for (const { input, expected } of testCases) {
      console.log(`Testing: ${input} -> ${expected}`);
      expect(input.toUpperCase()).toBe(expected);
    }
  });
});

// External data file example
test.describe('External test data', () => {
  // In real scenario, load from JSON file
  const externalData = [
    { id: 1, name: 'Test 1' },
    { id: 2, name: 'Test 2' }
  ];

  externalData.forEach((data) => {
    test(`External data test: ${data.name}`, async ({ page }) => {
      expect(data.id).toBeGreaterThan(0);
      expect(data.name).toBeTruthy();
    });
  });
});
