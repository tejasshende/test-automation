import Page from './page';
import locatorsRepo from '../repository/locators.repo';

/**
 * LoginPage - Page object encapsulating all login-related actions.
 * Uses locators from locators.repo.ts — keeps selectors centralised.
 */
class LoginPage extends Page {

    constructor() {
        super()
    }

    /**
     * Navigate to the OrangeHRM login page.
     * Reads the appURL from the running wdio config (set per environment).
     */
    async navigateToAppUrl(): Promise<void> {
        await super.launchBrowser(browser.options.baseUrl);
        expect(await browser.getTitle()).toBe('OrangeHRM');
    }

    /**
     * Enter a value into the username textbox.
     * @param username - the username string from the Examples table
     * @param password - the password string from the Examples table
     */
    async enterCredentials(username: string, password: string): Promise<void> {
        const usernameField = await locatorsRepo.usernameTextbox;
        await usernameField.waitForDisplayed();
        await usernameField.setValue(username);
        const passwordField = await locatorsRepo.passwordTextbox;
        await passwordField.waitForDisplayed();
        await passwordField.setValue(password);
    }

    /**
     * Click the login / submit button.
     */
    async validateLogin(): Promise<void> {
        const loginBtn = await locatorsRepo.loginButton;
        await loginBtn.waitForClickable();
        await loginBtn.click();

    }

    /**
     * Assert that the browser has navigated to the dashboard page.
     */
    async verifyDashboardUrl(): Promise<void> {
        await browser.waitUntil(
            async () => (await browser.getUrl()).includes('/dashboard'),
            { timeoutMsg: 'URL did not navigate to /dashboard in time' }
        );
    }

    /**
     * Assert that the invalid login error message is displayed.
     */
    async verifyInvalidLoginErrorMessage(): Promise<void> {
        const errorMsg = await locatorsRepo.invalidLoginErrorMessage;
        await errorMsg.waitForDisplayed();
        expect(await errorMsg.isDisplayed()).toBe(true);
    }

    /**
     * Assert that the required field messages are displayed for username and password.
     */
    async verifyRequiredFieldValidations(): Promise<void> {
        await browser.waitUntil(
            async () => {
                const len = await locatorsRepo.requiredFieldMessages.length;
                return len;
            },
            { timeoutMsg: 'Expected 2 required field validation messages' }
        );
        const finalLen = await locatorsRepo.requiredFieldMessages.length;
        expect(finalLen).toBe(2);
    }
}

export default new LoginPage();
