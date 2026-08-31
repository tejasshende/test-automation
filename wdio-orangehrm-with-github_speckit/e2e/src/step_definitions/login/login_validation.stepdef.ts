import { Given, When, Then } from '@wdio/cucumber-framework';
import loginPage from '../../resources/page_objects/login_validation.page';

// ── Background ──────────────────────────────────────────────────────

Given(/^the user is on the OrangeHRM login page$/, async () => {
    await loginPage.navigateToAppUrl();
});

When(/^the user enters valid username (.*) and password (.*)$/, async (username: string, password: string) => {
    await loginPage.enterCredentials(username, password);
});

When(/^the user clicks the login button$/, async () => {
    await loginPage.validateLogin();
});

Then(/^the user should be redirected to the dashboard page$/, async () => {
    await loginPage.verifyDashboardUrl();
});

Then(/^the user should see an invalid credentials error message$/, async () => {
    await loginPage.verifyInvalidLoginErrorMessage();
});

When(/^the user enters blank username (.*) and password (.*)$/, async (username: string, password: string) => {
    const u = username === '""' ? '' : username;
    const p = password === '""' ? '' : password;
    await loginPage.enterCredentials(u, p);
});

Then(/^the user should see an validations for username and password fields$/, async () => {
    await loginPage.verifyRequiredFieldValidations();
});