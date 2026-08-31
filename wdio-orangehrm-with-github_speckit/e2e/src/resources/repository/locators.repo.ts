import { $, $$ } from '@wdio/globals';

class locatorsRepo {

    //locators of orangehrm login page
    get usernameTextbox() { return $("//input[@name='username']") }
    get passwordTextbox() { return $("//input[@name='password']") }
    get loginButton() { return $("//button[@type='submit']") }
    get invalidLoginErrorMessage() { return $("//p[contains(@class, 'oxd-alert-content-text')]") }
    get requiredFieldMessages() { return $$("//span[contains(@class, 'oxd-input-field-error-message')]") }

    //locators of orangehrm dashboard page
    get dashboardText() { return $("//span/h6[text()='Dashboard']") }

    //locators of orangehrm forgot password page
    get forgotPasswordLink() { return $("//p[contains(@class, 'orangehrm-login-forgot-header')]") }
    get resetPasswordUsernameTextbox() { return $("//input[@name='username']") }
    get resetPasswordButton() { return $("//button[@type='submit']") }
    get cancelButton() { return $("//button[@type='button']") }
    get resetPasswordSuccessMessage() { return $("//h6[contains(@class, 'orangehrm-forgot-password-title')]") }
}


export default new locatorsRepo();