# Spec: 002 - Forgot Password

## Overview

Validate that a user can successfully request a password reset from the login page, and that they can cancel the process and return to the login screen.

## User Story

> **As a** registered OrangeHRM user who forgot their password  
> **I want to** be able to request a password reset link  
> **So that** I can regain access to my account  

## Acceptance Criteria

1. Clicking "Forgot your password?" on the login page navigates the user to the reset password page.
2. Submitting a valid username on the reset password page displays a success message confirming the reset link was sent.
3. Clicking the "Cancel" button on the reset password page navigates the user back to the login page.
