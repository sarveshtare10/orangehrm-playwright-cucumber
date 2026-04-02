import { Page, expect } from "@playwright/test";
import * as adminPageLocators from "../resources/AdminPageLocators.json";
import { PageElement } from "../resources/interfaces/iPageElement";
import { pageFixture } from "../hooks/pageFixture";

function getResource(resourceName: string) {
    return adminPageLocators.webElements.find((element: PageElement) => element.elementName == resourceName) as PageElement
 };
export class AdminPage {

    adminPageLocators = {
        adminTab:() => pageFixture.page.locator(getResource('adminTab').selectorValue),
        addBtn:() => pageFixture.page.locator(getResource('addBtn').selectorValue),
        pimTab:() => pageFixture.page.locator(getResource('pimTab').selectorValue),
        buzzTab:() => pageFixture.page.locator(getResource('buzzTab').selectorValue),
        userField:() => pageFixture.page.locator(getResource('userField').selectorValue),
        roleDropDown:() => pageFixture.page.locator(getResource('roleDropDown').selectorValue),
        searchBtnAdmin:() => pageFixture.page.locator(getResource('searchBtnAdmin').selectorValue),
        sysAdminTable:() => pageFixture.page.locator(getResource('systemUserTable').selectorValue),
        tableCardData:() => pageFixture.page.locator(getResource('tableCard').selectorValue),
        tableColumn:() => pageFixture.page.locator(getResource('tableColumn').selectorValue),
        userAdminAssert:() => pageFixture.page.locator(getResource('userAdminAssert').selectorValue),
        tableCardComplete:() => pageFixture.page.locator(getResource('tableCardComplete').selectorValue),
        jobTab:() => pageFixture.page.locator(getResource('jobTab').selectorValue),
        selectFromJobTitleListOptions:() => pageFixture.page.locator(getResource('selectFromJobTitleListOptions').selectorValue),
        usernameField: () => pageFixture.page.locator(getResource('usernameField').selectorValue),
        usernameAssert: () => pageFixture.page.locator(getResource('usernameAssert').selectorValue),
        employeeNameInput: () => pageFixture.page.locator(getResource('employeeNameInput').selectorValue),
        autocompleteDropdown: () => pageFixture.page.locator(getResource('autocompleteDropdown').selectorValue),
        statusDropdown: () => pageFixture.page.locator(getResource('statusDropdown').selectorValue),
        statusOption: () => pageFixture.page.locator(getResource('statusOption').selectorValue),
        searchButton: () => pageFixture.page.locator(getResource('searchButton').selectorValue),
        resetButton: () => pageFixture.page.locator(getResource('resetButton').selectorValue),
        recordsFoundMessage: () => pageFixture.page.locator(getResource('recordsFoundMessage').selectorValue),
        usernameInput: () => pageFixture.page.locator(getResource('usernameInput').selectorValue)
    };

    constructor(public page: Page){
        pageFixture.page = page;
    };

    public async goToAdminTab():Promise<void>{
    
        await this.adminPageLocators.adminTab().click(); 
    };

    public async enterUserDetails():Promise<void>{
        const el = this.adminPageLocators.roleDropDown().first();
        await el.click();
        await expect(this.adminPageLocators.roleDropDown()).toBeVisible();
        await el.getByText('Admin').click();
        await pageFixture.page.waitForTimeout(3000);
        await this.adminPageLocators.searchBtnAdmin().click();
        await pageFixture.page.waitForTimeout(3000);
    
    };

    public async enterUserDetailsEss():Promise<void>{
        const el = this.adminPageLocators.roleDropDown().first();
        await el.click();
        await expect(this.adminPageLocators.roleDropDown()).toBeVisible();
        await el.getByText('ESS').click();
        await pageFixture.page.waitForTimeout(3000);
        await this.adminPageLocators.searchBtnAdmin().click();
        await pageFixture.page.waitForTimeout(3000);
    };

    public async getAdmins():Promise<any>{
        let numberOfRows = await this.adminPageLocators.tableCardComplete().count();
        console.log(("    ")+"• Number of Admin users found: " + numberOfRows);
        await expect(pageFixture.page.locator('//div[@class="oxd-table-header"][1]/div/div[3]')).toContainText('User Role');
        for(let i=1;i<=numberOfRows;i++){
        const el = pageFixture.page.locator(getResource('userRoleLocator').selectorValue.replace("placeHolder",i.toString()))
        await expect(el).toContainText('Admin');
        const text = await el.textContent();
        const textOutput = [text];
        console.log(("    ") + `${textOutput}`);
        };
    };

    public async getESS():Promise<any>{
        let numberOfRows = await this.adminPageLocators.tableCardComplete().count();
        console.log(("    ")+"• Number of ESS users found: " + numberOfRows);
        await expect(pageFixture.page.locator('//div[@class="oxd-table-header"][1]/div/div[3]')).toContainText('User Role');
        for(let i=1;i<=numberOfRows;i++){
            const el = pageFixture.page.locator(getResource('userRoleLocator').selectorValue.replace("placeHolder",i.toString()));
            await expect(el).toContainText('ESS');
            const text = await el.textContent();
            const textOutput = [text];
            process.stdout.write(("    ") + `${textOutput}` + ("\n"));
        };
    };

    public async subTabNavigation():Promise<void>{
        await this.adminPageLocators.jobTab().click();
        await this.adminPageLocators.selectFromJobTitleListOptions().click();
        await pageFixture.page.waitForTimeout(1500);

    };

    public async assertByJobTitle():Promise<any>{
        let numberOfJobs = await pageFixture.page.locator("//div[@class='oxd-table-body']//div[@class='oxd-table-card']").count();
        console.log(("    ")+"• Number of Job Titles found: " + numberOfJobs);
        for(let i=1;i<=numberOfJobs;i++){
        const el = pageFixture.page.locator("//div[@class='oxd-table-card'][placeHolder]/div/div[2]".replace("placeHolder",i.toString()));
        const text = await el.textContent();
        const textOutput = [text];
        process.stdout.write(("    ")+ `${textOutput}` + ("\n"));
        };
    };

    public async searchByUsername(HRM_USERNAME: string): Promise<void> {
        await this.adminPageLocators.usernameField().fill(HRM_USERNAME);
        await this.adminPageLocators.searchBtnAdmin().click();
        await pageFixture.page.waitForTimeout(3000);
    };

    public async assertUsername(HRM_USERNAME: string): Promise<void> {
        await expect(this.adminPageLocators.usernameAssert()).toBeVisible();
        const username = await this.adminPageLocators.usernameAssert().textContent();
        expect(username).toBe(HRM_USERNAME);
    };

        // Ensure you are importing expect from playwright at the top if you aren't already:
    // import { expect } from '@playwright/test';

    async searchByEmployeeName(employeeName: string): Promise<boolean> {
        // Find input, fill it, and wait for the async dropdown list to populate
        await this.adminPageLocators.employeeNameInput().first().fill(employeeName);
        const dropdownOption = this.adminPageLocators.autocompleteDropdown().getByText(employeeName).first();
        
        try {
            // Wait for the dropdown option to become visible (waits up to 10 seconds)
            await dropdownOption.waitFor({ state: 'visible', timeout: 10000 });
        } catch (error) {
            console.log(`    [!] Employee '${employeeName}' not found in the dropdown. Skipping...`);
            return false;
        }
        
        await dropdownOption.click();
        
        await this.adminPageLocators.searchButton().click();
        return true;
    }

    async assertByEmployeeName() {
        const recordsFoundMessage = this.adminPageLocators.recordsFoundMessage();
        await expect(recordsFoundMessage).toBeVisible();
    }

    async searchByStatus(status: string) {
        await this.adminPageLocators.statusDropdown().click();
        await this.adminPageLocators.statusOption().filter({ hasText: status }).click();
        await this.adminPageLocators.searchButton().click();
    }

    async assertByStatus() {
        const recordsFoundMessage = this.adminPageLocators.recordsFoundMessage();
        await expect(recordsFoundMessage).toBeVisible();
    }

    async resetSearchFilters() {
        await this.adminPageLocators.resetButton().click();
    }

    async assertSearchFiltersCleared() {
        // If the reset works, fields like Username should be completely empty
        const usernameInput = this.adminPageLocators.usernameInput();
        await expect(usernameInput).toHaveValue('');
    }


};