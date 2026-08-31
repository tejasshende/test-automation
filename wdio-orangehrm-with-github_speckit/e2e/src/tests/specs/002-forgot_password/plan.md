# Plan: 002 - Forgot Password

## Objective

Implement an end-to-end BDD test that validates the "Forgot Password" functionality in OrangeHRM using WebdriverIO, Cucumber, and TypeScript.

## Technical Approach

### Page Object Model

- **`forgot_password.page.ts`** — Page object encapsulating:
  - Actions:
    - `clickForgotPasswordLink()`
    - `enterUsername(username)`
    - `clickResetPasswordButton()`
    - `clickCancelButton()`
  - Assertions:
    - `verifyResetPasswordMessage()`
    - `verifyRedirectedToLoginPage()`

### Locator Strategy

Use XPath/CSS selectors stored in `locators.repo.ts`

### Step Definitions

- `forgot_password.stepdef.ts` — Maps Gherkin steps to `forgot_password.page.ts` methods.
