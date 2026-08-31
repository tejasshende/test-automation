# Spec: 001 - Login Validation

## Overview

Validate that a registered user can successfully log into the OrangeHRM application using correct credentials and is redirected to the Dashboard page.

## Application Under Test

- **App**: OrangeHRM (open-source HR management)
- **Login URL**: `https://opensource-demo.orangehrmlive.com/web/index.php/auth/login`
- **Environment**: SIT (System Integration Testing)

## User Story

> **As a** registered OrangeHRM user  
> **I want to** log in with my valid username and password  
> **So that** I can access the HR dashboard and perform my daily tasks  

## Acceptance Criteria

1. The login page loads successfully with username and password fields visible.
2. When a user enters valid credentials and clicks **Login**, they are authenticated.
3. After successful login, the user is redirected to the **Dashboard** page.
4. The Dashboard page URL contains `/dashboard`.

5. When a user enters invalid credentials and clicks **Login**, an error message "Invalid credentials" is displayed.
6. When a user attempts to log in with blank fields, required field validation messages are displayed for both username and password.

> **Note:** Test data (credentials, expected values) is maintained in the feature file (`login_validation.feature`) as the single source of truth.

## Out of Scope

- Password reset / forgot password flow.
- Multi-factor authentication.
- Session timeout and token management.
