# Sauce Demo E2E Tests

UI test suite for [saucedemo.com](https://www.saucedemo.com) — a public web shop
built for test automation practice. Written with Playwright and JavaScript.

## What is covered

| File | Tests |
|---|---|
| `login.spec.js` | valid login, wrong password, locked-out user |
| `products.spec.js` | product listing, price sorting, detail page consistency |
| `cart.spec.js` | cart badge add/remove, cart page contents |
| `checkout.spec.js` | full checkout flow, form validation, total calculation |

12 tests. Every run also executes automatically on GitHub Actions (see the
Actions tab), with an HTML report uploaded as an artifact.

## Run it locally

```bash
npm install
npx playwright install chromium
npm test
npm run report
```

## Approach

- Tests are grouped by feature, one file per topic
- Selectors use the app's `data-test` attributes where available — stable
  against styling changes
- A single shared `login()` helper avoids repeating the same steps
- Negative paths (wrong password, empty form) are tested, not only the
  happy path

Part of the [borsux.com](https://borsux.com) project.
