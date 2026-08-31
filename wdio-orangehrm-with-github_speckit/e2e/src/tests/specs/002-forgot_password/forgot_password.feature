@regression
@forgot_password
Feature: Forgot Password Validation
  As a registered user of OrangeHRM
  I want to be able to reset my password
  So that I can regain access if I forget it

  Background:
    Given the user is on the OrangeHRM login page

  @positive
  Scenario Outline: Successfully request a password reset
    When the user clicks on the forgot password link
    And the user enters username <username> for reset
    And the user clicks the reset password button
    Then a success message should be displayed confirming the reset

    Examples:
      | username |
      | Admin    |

  @positive
  Scenario: Cancel password reset
    When the user clicks on the forgot password link
    And the user clicks the cancel button
    Then the user should be redirected back to the login page
