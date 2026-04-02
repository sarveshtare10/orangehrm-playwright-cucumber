@PIM @Regression
Feature: Employee Management and Advanced Search in PIM Module

    Background: User logs in and navigates to PIM module
        Given the user lands at the webpage.
        When User goes to the website and enters "Admin" and "admin123".
        Then The user is logged in.
        And User navigates to the PIM Tab

    @AdvancedSearch @MultiFilter
    Scenario: Verify employee search using multiple combined filters
        When User opens the advanced search filter section
        And User sets the Employment Status to "Full-Time Permanent"
        And User sets the Job Title to "Software Engineer"
        And User sets the Sub Unit to "Engineering"
        And User clicks on the Search button
        Then The employee grid should only display records matching the selected Job Title and Sub Unit
        And The total record count should match the displayed grid items

    @E2E @EmployeeLifecycle
    Scenario Outline: End-to-End Employee Lifecycle (Add, Search, Edit, Delete)
        # 1. Add new employee
        When User clicks on the Add Employee button
        And User enters First Name "<FIRST_NAME>", Middle Name "<MIDDLE_NAME>", and Last Name "<LAST_NAME>"
        And User saves the new employee
        Then A success toast message should be displayed
        
        # 2. Search for the newly created employee
        When User navigates back to the Employee List
        And User searches for the employee by Employee Name "<FIRST_NAME> <LAST_NAME>"
        Then The employee "<FIRST_NAME> <LAST_NAME>" should be present in the search results
        
        # 3. Delete the employee
        When User clicks the delete icon for the employee record
        And User confirms the deletion prompt
        Then A success toast message should be displayed
        
        # 4. Verify deletion
        When User searches for the employee by Employee Name "<FIRST_NAME> <LAST_NAME>"
        Then The employee grid should display "No Records Found"

        Examples:
        | FIRST_NAME | MIDDLE_NAME | LAST_NAME |
        | Automation | Test        | User01    |
        | John       | Q           | Public    |

    @NegativeSearch
    Scenario: Verify behavior when searching with conflicting valid criteria
        When User sets the Job Title to "Chief Executive Officer"
        And User sets the Sub Unit to "Quality Assurance"
        And User clicks on the Search button
        Then The employee grid should display "No Records Found"

    @DataScraping
    Scenario: Capture employee data from the grid and export to Excel
        When User captures the Id, First Name, and Last Name from the results
        Then The captured data is stored in a new Excel file named "exported_employees.xlsx"