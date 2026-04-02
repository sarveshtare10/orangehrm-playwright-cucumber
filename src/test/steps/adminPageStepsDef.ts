import { Given, Then, When, setDefaultTimeout } from "@cucumber/cucumber"
import { AdminPage } from "../pages/AdminPage"
import { Browser, Page, chromium, expect } from "@playwright/test";
import { pageFixture } from "../hooks/pageFixture";
import { Login } from "../pages/LoginPage";
import { ExcelUtil } from "../utility/ExcelUtil";

setDefaultTimeout(150000);


Given ('The user lands at the webpage', async function () {
    //await pageFixture.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
});

Given('User navigates to Admin Tab', async function (){
    let loginUserFunc = new AdminPage(pageFixture.page);
    await loginUserFunc.goToAdminTab();
});

When('User is able to select role.', async function () {
    let userDetails = new AdminPage(pageFixture.page);
    await userDetails.enterUserDetails();
});

When('User is able to select a ESS role.', async function () {
    let userDetails = new AdminPage(pageFixture.page);
    await userDetails.enterUserDetailsEss();
});

Then('User is able to search by Admin role', async function (){
    let userDetails = new AdminPage(pageFixture.page);
    await userDetails.getAdmins();
});

Then('User is able to search by ESS role', async function (){
    let userDetails = new AdminPage(pageFixture.page);
    await userDetails.getESS();
});

When('User clicks on Job sub-tab', async function (){
    let userDetails = new AdminPage(pageFixture.page);
    await userDetails.subTabNavigation();
});

Then('All jobs are shown', async function (){
    let userDetails = new AdminPage(pageFixture.page);
    await userDetails.assertByJobTitle();
});

When('When User enters a {string} to search', async function (HRM_USERNAME: string) {
    let userDetails = new AdminPage(pageFixture.page);
    await userDetails.searchByUsername(HRM_USERNAME);
});

Then('User is able to search by username', async function (HRM_USERNAME: string) {
    let userDetails = new AdminPage(pageFixture.page);
    await userDetails.assertUsername(HRM_USERNAME);
});

When('User enters an {string} in the employee name field', async function (employeeName: string) {
    let adminPage = new AdminPage(pageFixture.page);
    await adminPage.searchByEmployeeName(employeeName);
});

Then('User is able to search by employee name', async function () {
    let adminPage = new AdminPage(pageFixture.page);
    await adminPage.assertByEmployeeName();
});

When('User selects a user status {string}', async function (status: string) {
    let adminPage = new AdminPage(pageFixture.page);
    await adminPage.searchByStatus(status);
});

Then('User is able to filter by status', async function () {
    let adminPage = new AdminPage(pageFixture.page);
    await adminPage.assertByStatus();
});

When('User clicks on the Reset button', async function () {
    let adminPage = new AdminPage(pageFixture.page);
    await adminPage.resetSearchFilters();
});

Then('The search filters are cleared', async function () {
    let adminPage = new AdminPage(pageFixture.page);
    await adminPage.assertSearchFiltersCleared();
});

When('User searches for each employee name from the {string} file', async function (excelFileName: string) {
    const adminPage = new AdminPage(pageFixture.page);
    
    const employeeData = ExcelUtil.getExcelData(excelFileName);

    // Loop through each employee record from the Excel file
    for (const employee of employeeData) {
        const employeeName = employee.EMPLOYEE_NAME;
        if (employeeName) {
            console.log(`  -> Searching for employee: ${employeeName}`);
            const isFound = await adminPage.searchByEmployeeName(employeeName);
            
            if (isFound) {
                await adminPage.assertByEmployeeName();
            }
            
            // Reset the search form to ensure a clean state for the next iteration
            await adminPage.resetSearchFilters();
        }
    }
});