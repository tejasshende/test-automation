# Plan: 001 - Login Validation

## Objective

Implement an end-to-end BDD test that validates all scenarios of login page of OrangeHRM using WebdriverIO, Cucumber, and TypeScript.

## Technical Approach

### Page Object Model

- **`page.ts`** — Base page class with shared helpers:
  - `launchBrowser()`
  - `clickElement()`
  - `typeKeys()`
  - `getElementText()`
  - `closeBrowser()`

- **`login_validation.page.ts`** — Login validation page object encapsulating:
  - Actions:
    - `navigateToAppUrl()`
    - `enterCredentials(username, password)`
    - `validateLogin()`
  - Assertions:
    - `verifyDashboardUrl()`

### Locator Strategy

Use XPath selectors stored in `locators.repo.ts`

### Step Definitions

Step definitions under `e2e/src/step_definitions/login/`:

- `login_validation.stepdef.ts` — Maps Gherkin steps to `login_validation.page.ts` methods.

### Test Data

All test data (credentials, expected values) is defined inline in the feature file (`login_validation.feature`) via Gherkin `Scenario Outline` + `Examples` table. No external data files are needed for this spec.

## Dependencies

- WebdriverIO v7 with Cucumber framework
- Selenium Standalone service
- TypeScript + ts-node
- Environment config (`sit.conf.ts`)

## Risks & Mitigations

| Risk                                    | Mitigation                                      |
|-----------------------------------------|-------------------------------------------------|
| Demo site may be slow or unavailable    | Set generous `waitforTimeout` (90s in wdio.conf) |
| Locators may change on demo site        | Centralize locators in `locators.repo.ts`        |
| Flaky due to network latency            | Add explicit waits before assertions             |
