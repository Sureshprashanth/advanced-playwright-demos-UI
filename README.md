# Advanced Playwright Demonstrations

A comprehensive showcase of **advanced Playwright** features and techniques. This repository demonstrates professional-grade testing patterns including visual regression testing, API testing, performance monitoring, multi-browser testing, and more.

## 🎯 What You'll Learn

This project showcases production-ready techniques:

- **Visual Regression Testing** — Detect UI changes automatically
- **API Testing** — Direct API calls without UI
- **Combined API + UI Testing** — End-to-end flows with backend verification
- **Performance Testing** — Measure page load times and metrics
- **Multi-Browser Testing** — Run tests across Chromium, Firefox, WebKit
- **Advanced Selectors** — CSS, XPath, and Playwright locators
- **Custom Fixtures** — Reusable test setup and teardown
- **Data-Driven Testing** — Parameterized tests with multiple inputs
- **Network Interception** — Mock APIs and test offline scenarios
- **Screenshot & Trace Debugging** — Capture test execution details

## 📋 Prerequisites

- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher
- **Git**: For version control

## 🚀 Quick Start

### 1. Clone Repository
```bash
git clone https://github.com/Sureshprashanth/advanced-playwright-demos.git
cd advanced-playwright-demos
```

### 2. Install Dependencies
```bash
npm install
npx playwright install
```

### 3. Run Demos
```bash
# Run all tests
npm test

# Run specific demo
npm run test:visual      # Visual regression tests
npm run test:api         # API testing demos
npm run test:performance # Performance metrics
npm run test:multi-browser # Cross-browser testing

# Debug mode
npm run test:debug

# Interactive UI mode
npm run test:ui
```

## 📁 Project Structure

```
advanced-playwright-demos/
├── tests/
│   ├── visual-regression/      # Visual comparison testing
│   │   ├── visual-login.spec.ts
│   │   └── visual-dashboard.spec.ts
│   ├── api-testing/            # API request & verification
│   │   ├── api-basic.spec.ts
│   │   ├── api-data-validation.spec.ts
│   │   └── api-ui-combined.spec.ts
│   ├── performance/            # Page performance metrics
│   │   ├── page-load-time.spec.ts
│   │   ├── lighthouse.spec.ts
│   │   └── network-monitoring.spec.ts
│   ├── cross-browser/          # Multi-browser tests
│   │   └── cross-browser.spec.ts
│   ├── advanced-selectors/     # Complex selector patterns
│   │   ├── css-selectors.spec.ts
│   │   ├── xpath-selectors.spec.ts
│   │   └── playwright-locators.spec.ts
│   ├── custom-fixtures/        # Reusable test setup
│   │   └── fixtures.spec.ts
│   ├── data-driven/            # Parameterized tests
│   │   └── data-driven.spec.ts
│   └── network-interception/   # Mock APIs
│       └── network-mock.spec.ts
├── fixtures/                   # Reusable test utilities
│   ├── auth.fixture.ts
│   ├── api.fixture.ts
│   └── database.fixture.ts
├── utils/                      # Helper functions
│   ├── assertions.ts
│   ├── performance.ts
│   └── data-generators.ts
├── test-data/                  # Test data files
│   ├── users.json
│   └── products.json
├── snapshots/                  # Visual regression baselines
├── playwright.config.ts        # Playwright configuration
└── tsconfig.json              # TypeScript config
```

## 🔍 Demo Showcases

### 1. Visual Regression Testing
Automatically detect UI changes by comparing screenshots.

```typescript
test('Visual: Login page should match baseline', async ({ page }) => {
  await page.goto('https://practicetestautomation.com/login');
  await expect(page).toHaveScreenshot('login-page.png');
});
```

**Use Cases:**
- Design system changes
- CSS regression detection
- Responsive design validation
- Brand consistency checks

### 2. API Testing
Test REST APIs directly with request/response validation.

```typescript
test('API: Get user details', async ({ request }) => {
  const response = await request.get('/api/users/1');
  expect(response.status()).toBe(200);
  
  const body = await response.json();
  expect(body).toHaveProperty('id');
  expect(body.id).toBe(1);
});
```

**Features:**
- HTTP methods (GET, POST, PUT, DELETE)
- Request/response validation
- Header management
- Authentication handling

### 3. API + UI Combined Testing
Verify backend data through UI interactions.

```typescript
test('Combined: Create user via API, verify in UI', async ({ 
  page, 
  request, 
  apiClient 
}) => {
  // Create via API
  const user = await apiClient.createUser({
    name: 'John Doe',
    email: 'john@example.com'
  });

  // Verify in UI
  await page.goto(`/users/${user.id}`);
  await expect(page.locator('h1')).toContainText('John Doe');
});
```

### 4. Performance Testing
Measure and monitor page performance metrics.

```typescript
test('Performance: Login page load time', async ({ page }) => {
  const startTime = Date.now();
  await page.goto('https://practicetestautomation.com/login');
  const loadTime = Date.now() - startTime;

  expect(loadTime).toBeLessThan(3000); // 3 second threshold
  console.log(`⚡ Page loaded in ${loadTime}ms`);
});
```

**Metrics Tracked:**
- Page load time
- First Contentful Paint (FCP)
- Largest Contentful Paint (LCP)
- Cumulative Layout Shift (CLS)
- Memory usage
- Network requests

### 5. Multi-Browser Testing
Run same tests across different browsers automatically.

```typescript
test('Cross-browser: Login works on all browsers', async ({ 
  page, 
  browserName 
}) => {
  test.skip(browserName === 'webkit', 'Skip WebKit for now');
  
  await page.goto('https://practicetestautomation.com/login');
  await page.fill('input[name="username"]', 'student');
  await page.fill('input[name="password"]', 'Password123');
  await page.click('button[type="submit"]');
  
  await expect(page).toHaveURL(/.*dashboard/);
});
```

### 6. Advanced Selectors
Master different selection techniques.

```typescript
test('Selectors: Various ways to find elements', async ({ page }) => {
  // CSS Selector
  const cssElement = page.locator('input[name="username"]');

  // XPath
  const xpathElement = page.locator('//input[@name="username"]');

  // Text Content
  const textElement = page.locator('button:has-text("Login")');

  // Playwright Locator
  const playwrightElement = page
    .locator('form')
    .locator('input[type="text"]')
    .first();

  // Combine multiple selectors
  const combined = page
    .locator('.login-form')
    .locator('input[name="username"]');
});
```

### 7. Custom Fixtures
Create reusable test setup for common scenarios.

```typescript
test('Custom Fixture: Authenticated user session', async ({ 
  page,
  authenticatedPage 
}) => {
  // authenticatedPage is pre-logged in
  await authenticatedPage.goto('/dashboard');
  await expect(authenticatedPage.locator('h1')).toContainText('Dashboard');
});
```

### 8. Data-Driven Testing
Run same test with multiple data sets.

```typescript
const users = [
  { username: 'student', password: 'Password123', expectedRole: 'Student' },
  { username: 'instructor', password: 'Password123', expectedRole: 'Instructor' },
  { username: 'admin', password: 'Password123', expectedRole: 'Admin' }
];

users.forEach(user => {
  test(`Data-driven: Login as ${user.expectedRole}`, async ({ page }) => {
    await page.goto('https://practicetestautomation.com/login');
    await page.fill('input[name="username"]', user.username);
    await page.fill('input[name="password"]', user.password);
    await page.click('button[type="submit"]');
    
    // Verify role
    const role = await page.locator('[data-testid="user-role"]').textContent();
    expect(role).toBe(user.expectedRole);
  });
});
```

### 9. Network Interception
Mock APIs and test offline scenarios.

```typescript
test('Network: Mock API responses', async ({ page }) => {
  // Intercept requests
  await page.route('/api/users', route => {
    route.abort(); // Block API
  });

  await page.goto('https://example.com/users');
  
  // Page should show error state
  await expect(page.locator('.error-message')).toBeVisible();
});

test('Network: Mock successful response', async ({ page }) => {
  await page.route('/api/products', route => {
    route.continue({
      response: {
        status: 200,
        body: JSON.stringify([
          { id: 1, name: 'Product 1' }
        ])
      }
    });
  });

  await page.goto('https://example.com/products');
  await expect(page.locator('text=Product 1')).toBeVisible();
});
```

### 10. Debugging & Traces
Capture detailed execution traces for debugging.

```typescript
test('Debugging: Trace capture', async ({ page }, testInfo) => {
  await page.context().tracing.start({ screenshots: true, snapshots: true });

  await page.goto('https://practicetestautomation.com/login');
  
  await page.context().tracing.stop({ 
    path: `${testInfo.outputPath('trace')}.zip` 
  });
});
```

Run trace viewer:
```bash
npx playwright show-trace trace.zip
```

## 🔧 Configuration

### Playwright Config
See `playwright.config.ts` for:
- Browser configuration
- Test timeout settings
- Screenshot options
- Video recording settings
- Report generation

### Environment Setup

```bash
# Run tests in headed mode
npm run test:headed

# Debug specific test
npm run test:debug -- tests/api-testing/api-basic.spec.ts

# Generate test code
npm run codegen  # Opens Playwright Inspector
```

## 📊 Reports

Tests generate detailed reports:
- HTML report with screenshots
- Test execution timeline
- Video recordings (on failure)
- Trace files for debugging

View reports:
```bash
npm run test:report
```

## 🎓 Learning Path

Start with these examples in order:

1. **Basic API Testing** — `api-testing/api-basic.spec.ts`
2. **Visual Regression** — `visual-regression/visual-login.spec.ts`
3. **Performance Metrics** — `performance/page-load-time.spec.ts`
4. **API + UI Combined** — `api-testing/api-ui-combined.spec.ts`
5. **Advanced Selectors** — `advanced-selectors/playwright-locators.spec.ts`
6. **Custom Fixtures** — `custom-fixtures/fixtures.spec.ts`
7. **Data-Driven Testing** — `data-driven/data-driven.spec.ts`
8. **Network Mocking** — `network-interception/network-mock.spec.ts`

## 🛠️ Troubleshooting

**Snapshot mismatch?**
```bash
npx playwright test --update-snapshots
```

**Tests timeout?**
Increase timeout in `playwright.config.ts` or per test:
```typescript
test('My test', async ({ page }) => {
  // test code
}, { timeout: 60000 }); // 60 seconds
```

**Chromium not found?**
```bash
npx playwright install chromium
```

**Debugging traces?**
```bash
npx playwright show-trace path/to/trace.zip
```

## 📚 Best Practices Demonstrated

✅ Type-safe tests with TypeScript  
✅ Reusable fixtures and utilities  
✅ Data-driven testing patterns  
✅ API testing alongside UI  
✅ Performance monitoring  
✅ Visual regression detection  
✅ Error handling and retry logic  
✅ Clear test organization  
✅ Meaningful assertions  
✅ Comprehensive reporting  

## 🤝 Contributing

1. Fork the repository
2. Create feature branch
3. Add your demo/test
4. Submit pull request

## 📄 License

MIT License - see LICENSE file

## 📞 Support

- 📖 [Playwright Documentation](https://playwright.dev)
- 🎯 [Best Practices Guide](https://playwright.dev/docs/best-practices)
- 🐛 [GitHub Issues](https://github.com/Sureshprashanth/advanced-playwright-demos/issues)

---

**Built with ❤️ for QA Engineers & Developers**
