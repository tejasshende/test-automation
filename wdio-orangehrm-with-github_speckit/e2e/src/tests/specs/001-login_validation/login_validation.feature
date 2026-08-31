@regression
Feature: Login Validation
  As a registered user of OrangeHRM
  I want to login with valid credentials
  So that I can access the OrangeHRM dashboard

  Background:
    Given the user is on the OrangeHRM login page

  @positive
  Scenario Outline: Successful login with valid username and password
    When the user enters valid username <username> and password <password>
    And the user clicks the login button
    Then the user should be redirected to the dashboard page

    Examples:
      | username | password |
      | Admin    | admin123 |

  @negative
  Scenario Outline: Failed login with invalid username and password
    When the user enters valid username <username> and password <password>
    And the user clicks the login button
    Then the user should see an invalid credentials error message

    Examples:
      | username | password |
      | wronguser | wrongpass |

    @negative
    Scenario Outline: Failed login with blank username and password
      When the user enters blank username <username> and password <password>
      And the user clicks the login button
      Then the user should see an validations for username and password fields

    Examples:
      | username | password |
      | "" | "" |
  