@UserRole @Regression
Feature: User searches other users for Admin Role

    Background: User logs in.
        Given the user lands at the webpage.
        When User goes to the website and enters "Admin" and "admin123".
        Then The user is logged in.
    
    @SearchByAdmin
    Scenario: User is able to search Admins
        And User navigates to Admin Tab
        When User is able to select role.
        Then User is able to search by Admin role

    @SearchByESS
    Scenario: User is able to search ESS
        And User navigates to Admin Tab
        When User is able to select a ESS role.
        Then User is able to search by ESS role
        
    @SearchByJob
    Scenario: User is able to search for Jobs
        And User navigates to Admin Tab
        When User clicks on Job sub-tab
        Then All jobs are shown

    @SearchByUsername
    Scenario: User is able to search by username
        And User navigates to Admin Tab
        When User enters a "<HRM_USERNAME>" to search
        Then User is able to search by username

        Examples:
        |   HRM_USERNAME     | 
        |   Admin            | 
        |   Felipe           | 
        |   john doe         | 

    @SearchByEmployeeNameFromExcel
    Scenario: User is able to search by Employee Name using data from an Excel file
        And User navigates to Admin Tab
        When User searches for each employee name from the "testdata/employees.xlsx" file

    @SearchByStatus
    Scenario: User is able to search by Status
        And User navigates to Admin Tab
        When User selects a user status "<STATUS>"
        Then User is able to filter by status

        Examples:
        |   STATUS           |
        |   Enabled          |
        |   Disabled         |

    @ResetSearch
    Scenario: User is able to reset the search filters
        And User navigates to Admin Tab
        When User clicks on the Reset button
        Then The search filters are cleared