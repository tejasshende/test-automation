import { When, Then } from '@cucumber/cucumber';
import forgotPasswordPage from '../../resources/page_objects/forgot_password.page';

When(/^the user clicks on the forgot password link$/, async () => {
    await forgotPasswordPage.clickForgotPasswordLink();
});

When(/^the user enters username (.*) for reset$/, async (username: string) => {
    await forgotPasswordPage.enterUsername(username);
});

When(/^the user clicks the reset password button$/, async () => {
    await forgotPasswordPage.clickResetPasswordButton();
});

Then(/^a success message should be displayed confirming the reset$/, async () => {
    await forgotPasswordPage.verifyResetPasswordMessage();
});

When(/^the user clicks the cancel button$/, async () => {
    await forgotPasswordPage.clickCancelButton();
});

Then(/^the user should be redirected back to the login page$/, async () => {
    await forgotPasswordPage.verifyRedirectedToLoginPage();
});
