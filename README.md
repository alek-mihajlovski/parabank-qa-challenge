# ParaBank QA challenge

| Deliverable | Location |
|---|---|
| Manual test cases (Transfer Funds) | [docs/test-cases.md](docs/test-cases.md) |
| Bug reports | [docs/bug-reports.md](docs/bug-reports.md) |
| UI tests (3) | [tests/ui](tests/ui) |
| API test (1) | [tests/api](tests/api) |

## Running the tests

Requires Node.js 20 or newer.

```bash
npm install
npx playwright install chromium
npm test            # all tests
npm run test:ui     # UI only
npm run test:api    # API only
npm run report      # open the HTML report
```

The tests run against https://parabank.parasoft.com/parabank/.

## What is automated

| Test | What it checks |
|---|---|
| Registration (UI) | A new customer can register, log out and log in again |
| Open account (UI) | A customer can open a savings account and see it in Accounts Overview |
| Transfer funds (UI) | A transfer changes the balances of both accounts correctly |
| Customer (API) | The API returns the customer and their checking account |

## Approach

- **Page Object Model:** each page has its own file in `pages/` with its locators and actions. The checks are in the tests.
- **Test data:** every test creates its own customer with a unique username (`data/customer.ts`), so the tests do not depend on each other.
- **Balances:** the transfer test reads the balances before and after the transfer and compares them, because the opening balance can change.

## Test results

**Automated tests:** 4 of 4 passed on the live site (3 UI tests and 1 API test) in Chromium on Windows 11.

**Manual testing:** two bugs are reported in [docs/bug-reports.md](docs/bug-reports.md). I found more than two bugs during testing, but the task asks for up to two, so I reported the ones I consider most important. I'm happy to share the others.
