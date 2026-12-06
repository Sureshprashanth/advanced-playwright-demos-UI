# Advanced Playwright Demos

Focused TypeScript examples for visual regression, API testing, browser coverage, fixtures, and network interception.

## Quick start

Use Node.js 22 and npm.

```sh
git clone https://github.com/Sureshprashanth/advanced-playwright-demos-UI.git
cd advanced-playwright-demos-UI
npm install
npx playwright install
npx playwright test --list
npm run test:api
```

Start with `--list` to see what the checkout discovers. Some demos rely on public practice sites or APIs. Screenshot comparisons also depend on matching browser and operating-system baselines.

## Explore the code

- [Visual regression](tests/visual-regression) and [cross-browser](tests/cross-browser) cover browser-specific behavior.
- [API testing](tests/api-testing) and [network interception](tests/network-interception) show request-level testing and response control.
- [Custom fixtures](tests/custom-fixtures) and [data-driven tests](tests/data-driven) demonstrate reusable setup and parameterized cases.
- Use `npm run test:report` to open the HTML report after a run.
