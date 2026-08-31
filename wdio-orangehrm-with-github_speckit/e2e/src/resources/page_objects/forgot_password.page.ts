import Page from './page';
import locatorsRepo from '../repository/locators.repo';
import 'dotenv/config';

class ForgotPasswordPage extends Page {
    constructor() {
        super()
    }

    async clickForgotPasswordLink(): Promise<void> {
        const link = await locatorsRepo.forgotPasswordLink;
        await link.waitForClickable();
        await link.click();
    }

    async enterUsername(username: string): Promise<void> {
        const usernameField = await locatorsRepo.resetPasswordUsernameTextbox;
        await usernameField.waitForDisplayed();
        await usernameField.setValue(username);
    }

    async clickResetPasswordButton(): Promise<void> {
        const resetBtn = await locatorsRepo.resetPasswordButton;
        await resetBtn.waitForClickable();
        await resetBtn.click();
    }

    async clickCancelButton(): Promise<void> {
        const cancelBtn = await locatorsRepo.cancelButton;
        await cancelBtn.waitForClickable();
        await cancelBtn.click();
    }

    async verifyResetPasswordMessage(): Promise<void> {
        await browser.waitUntil(
            async () => (await browser.getUrl()).includes('sendPasswordReset'),
            { timeoutMsg: 'URL did not navigate to sendPasswordReset in time' }
        );
        const successMsg = await locatorsRepo.resetPasswordSuccessMessage;
        await successMsg.waitForDisplayed();
        expect(await successMsg.isDisplayed()).toBe(true);
    }

    async verifyRedirectedToLoginPage(): Promise<void> {
        const loginBtn = await locatorsRepo.loginButton;
        await loginBtn.waitForDisplayed();
        expect(await loginBtn.isDisplayed()).toBe(true);
        expect(await browser.getUrl()).toContain('/auth/login');
    }
}

export default new ForgotPasswordPage();
