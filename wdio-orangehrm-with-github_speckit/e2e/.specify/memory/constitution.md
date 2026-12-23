# UI Test Automation Constitution

## Core Principles

### I. Behavior-Driven Development (BDD) First
All test scenarios must be defined using the Gherkin syntax in `.feature` files. We prioritize clear, readable specifications that bridge the gap between technical and non-technical stakeholders. Spec files (.ts) are not to be created for test execution. All feature files must reside under the `tests/specs` directory.

### II. Page Object Model (POM)
We strictly adhere to the Page Object Model design pattern. UI elements and page-specific logic must be encapsulated within dedicated page object classes under the `resources/page_objects` directory. Test steps should only interact with page objects, never directly with WebdriverIO selectors, to maximize reusability and maintainability.

### III. TypeScript & Strong Typing
TypeScript is the exclusive language for test scripting. All code must be strongly typed to leverage compile-time checking, improve editor intellisense, and ensure robust and scalable code structure.

### IV. Spec-Driven Process
All feature development must follow the GitHub Spec-Kit process. Every new feature or test suite must have an associated `spec.md`, `plan.md`, and `tasks.md` before implementation begins. This ensures thoughtful design, modular implementation, and consistent traceability.

### V. Segregation of Concerns
Maintain a clear separation between test scenarios, page definitions, locators, configurations, and data. Locators should ideally be maintained in `resources/repository/locators.repo.ts`, API endpoints in `api.repo.ts`, and environment-specific configs in `resources/config/<environment>.conf.ts`.

### VI. Step Definitions Convention

#### Directory Structure
All step definition files reside under `e2e/src/step_definitions/` grouped by feature test type:

```
e2e/src/step_definitions/
├── sanity/
│   └── login_validation.stepdef.ts
└── smoke/
    └── login_validation.stepdef.ts
```

The glob pattern `./e2e/src/step_definitions/*/*.ts` in `wdio.conf.ts` auto-discovers all step files.

#### Naming Convention
- File: `<feature-domain>/<feature-name>.stepdef.ts` (e.g. `login/login_validation.stepdef.ts`)
- Align one step_definition file per feature file where possible.

#### Mapping Rules
- Each Gherkin step (`Given` / `When` / `Then`) maps to exactly one function in the step_definition file.
- Step definitions must **not** contain business logic — they delegate to page object methods.
- Parameterized data (`{string}`, `{int}`, etc.) is injected by Cucumber from the `Examples` table in the `.feature` file. No hardcoded test data in step definitions.

#### Current Step Definitions Map

| Gherkin Step | Step Definition File | Page Object Method |
|---|---|---|
| `Given the user is on the OrangeHRM login page` | `login/login_validation.stepdef.ts` | `loginPage.navigateToAppUrl()` |
| `When the user enters valid username "<username>" and "<password>"` | `login/login_validation.stepdef.ts` | `loginPage.enterCredentials(username, password)` |
| `And the user clicks the login button` | `login/login_validation.stepdef.ts` | `loginPage.validateLogin()` |
| `Then the user should be redirected to the dashboard page` | `login/login_validation.stepdef.ts` | `loginPage.verifyDashboardUrl()` |

#### Data Flow

```
.feature (Examples table)
    ↓  Cucumber injects {string} params
step_definitions/*.stepdef.ts
    ↓  delegates to page object methods
resources/page_objects/*.page.ts
    ↓  reads elements from
resources/repository/locators.repo.ts
```
