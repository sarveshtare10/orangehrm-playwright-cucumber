@LoginAPI @Regression
Feature: Login via API

    Scenario: login with post request and redirect to dashboard
        Given User sends a POST request to "https://opensource-demo.orangehrmlive.com/web/index.php/auth/validate" with username "admin" and password "admin123"
        Then User is redirected to "https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index"

    Scenario: save previous login session token and directly open dashboard
        Given User has a valid session token from a previous login
        When User navigates directly to "https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index"
        Then The user is logged in.
