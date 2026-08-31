# Tasks: 001 - Login Validation

## Checklist

- [x] **Task 1**: Define login locators in `locators.repo.ts`
  - Added XPath selectors for username input, password input, login button, and dashboard heading.

- [x] **Task 2**: Implement base page object (`page.ts`)
  - Added `launchBrowser(appURL)` method to navigate to a URL.
  - Added shared helpers: `clickElement()`, `typeKeys()`, `getElementText()`, `closeBrowser()`.

- [x] **Task 3**: Implement login validation page object (`login_validation.page.ts`)
  - Added `navigateToAppUrl()` — launches browser and verifies page title.
  - Added `enterCredentials(username, password)` — fills both fields.
  - Added `validateLogin()` — clicks the login button.
  - Added `verifyDashboardUrl()` — asserts URL contains `/dashboard`.

- [x] **Task 4**: Write Cucumber step definitions (`login_validation.stepdef.ts`)
  - `Given the user is on the OrangeHRM login page` → `loginPage.navigateToAppUrl()`.
  - `When the user enters valid username <username> and password <password>` → `loginPage.enterCredentials(username, password)`.
  - `When the user clicks the login button` → `loginPage.validateLogin()`.
  - `Then the user should be redirected to the dashboard page` → `loginPage.verifyDashboardUrl()`.

- [x] **Task 5**: Add invalid credentials negative scenario
  - Added invalid login error message locator to `locators.repo.ts`.
  - Added `verifyInvalidLoginErrorMessage()` to page object.
  - Added `@negative` scenario to `login_validation.feature`.
  - Added step definition mapping to `login_validation.stepdef.ts`.

- [x] **Task 6**: Add blank credentials negative scenario
  - Added required field messages locator to `locators.repo.ts`.
  - Added `verifyRequiredFieldValidations()` to page object.
  - Added `@negative` scenario to `login_validation.feature`.
  - Added step definitions for blank credentials.

- [ ] **Task 6**: Verify feature file `login_validation.feature` is syntactically correct
  - Run a dry-run to confirm Gherkin parsing works with no undefined steps.

- [ ] **Task 7**: Execute the test against SIT environment
  - Run `npm run sit:regression` and validate the scenario passes.
  - Verify cucumber report is generated in `e2e/src/output/reports/`.

## Definition of Done

- All step definitions map to the feature file with zero undefined steps.
- The scenario passes end-to-end against the SIT OrangeHRM demo instance.
- Cucumber HTML report is generated successfully.
