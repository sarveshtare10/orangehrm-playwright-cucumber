import { Page, expect } from "@playwright/test";
import * as pimLocators from "../resources/PimEmployeeListLocators.json";
import { PageElement } from "../resources/interfaces/iPageElement";
import { pageFixture } from "../hooks/pageFixture";

function getResource(resourceName: string) {
    return pimLocators.webElements.find((element: PageElement) => element.elementName == resourceName) as PageElement;
}

export class PimEmployeeListPage {
    
    pimPageLocators = {
        pimTab: () => pageFixture.page.locator(getResource('pimTab').selectorValue),
        employeeListTab: () => pageFixture.page.locator(getResource('employeeListTab').selectorValue),
        addEmployeeTab: () => pageFixture.page.locator(getResource('addEmployeeTab').selectorValue),
        employmentStatusDropdown: () => pageFixture.page.locator(getResource('employmentStatusDropdown').selectorValue),
        jobTitleDropdown: () => pageFixture.page.locator(getResource('jobTitleDropdown').selectorValue),
        subUnitDropdown: () => pageFixture.page.locator(getResource('subUnitDropdown').selectorValue),
        employeeNameSearchInput: () => pageFixture.page.locator(getResource('employeeNameSearchInput').selectorValue),
        searchButton: () => pageFixture.page.locator(getResource('searchButton').selectorValue),
        firstNameInput: () => pageFixture.page.locator(getResource('firstNameInput').selectorValue),
        middleNameInput: () => pageFixture.page.locator(getResource('middleNameInput').selectorValue),
        lastNameInput: () => pageFixture.page.locator(getResource('lastNameInput').selectorValue),
        saveButton: () => pageFixture.page.locator(getResource('saveButton').selectorValue),
        toastMessage: () => pageFixture.page.locator(getResource('toastMessage').selectorValue),
        tableRecords: () => pageFixture.page.locator(getResource('tableRecords').selectorValue),
        deleteIcon: () => pageFixture.page.locator(getResource('deleteIcon').selectorValue),
        confirmDeleteButton: () => pageFixture.page.locator(getResource('confirmDeleteButton').selectorValue),
        noRecordsFoundText: () => pageFixture.page.locator(getResource('noRecordsFoundText').selectorValue),
        recordsFoundText: () => pageFixture.page.locator(getResource('recordsFoundText').selectorValue),
        dropdownOptions: () => pageFixture.page.locator(getResource('dropdownOptions').selectorValue),
        autocompleteList: () => pageFixture.page.locator(getResource('autocompleteList').selectorValue)
    };

    constructor(public page: Page) {
        pageFixture.page = page;
    }

    public async navigateToPimTab(): Promise<void> {
        await this.pimPageLocators.pimTab().click();
    }

    public async openAdvancedSearch(): Promise<void> {
        // The advanced search is usually open by default on the Employee List page.
        // We just ensure the search button is visible.
        await expect(this.pimPageLocators.searchButton()).toBeVisible();
    }

    private async selectDropdownOption(dropdownLocator: any, optionText: string): Promise<void> {
        await dropdownLocator.click();
        await this.pimPageLocators.dropdownOptions().filter({ hasText: optionText }).click();
    }

    public async setEmploymentStatus(status: string): Promise<void> {
        await this.selectDropdownOption(this.pimPageLocators.employmentStatusDropdown(), status);
    }

    public async setJobTitle(title: string): Promise<void> {
        await this.selectDropdownOption(this.pimPageLocators.jobTitleDropdown(), title);
    }

    public async setSubUnit(unit: string): Promise<void> {
        await this.selectDropdownOption(this.pimPageLocators.subUnitDropdown(), unit);
    }

    public async clickSearch(): Promise<void> {
        await this.pimPageLocators.searchButton().click();
        // Wait for grid to load by waiting for either records found or no records message
        await Promise.race([
            this.pimPageLocators.recordsFoundText().waitFor({ state: 'visible' }),
            this.pimPageLocators.noRecordsFoundText().waitFor({ state: 'visible' })
        ]).catch(() => {}); // Catch timeout if grid is perfectly empty but no message
    }

    public async verifyRecordCountMatchesGrid(): Promise<void> {
        const recordText = await this.pimPageLocators.recordsFoundText().textContent();
        const match = recordText?.match(/\d+/); // Extract numbers from text like "(5) Records Found"
        if (match) {
            const expectedCount = parseInt(match[0], 10);
            const actualCount = await this.pimPageLocators.tableRecords().count();
            expect(actualCount).toEqual(expectedCount);
        }
    }

    public async clickAddEmployee(): Promise<void> {
        await this.pimPageLocators.addEmployeeTab().click();
    }

    public async fillEmployeeDetails(first: string, middle: string, last: string): Promise<void> {
        await this.pimPageLocators.firstNameInput().fill(first);
        await this.pimPageLocators.middleNameInput().fill(middle);
        await this.pimPageLocators.lastNameInput().fill(last);
    }

    public async saveNewEmployee(): Promise<void> {
        await this.pimPageLocators.saveButton().click();
    }

    public async verifySuccessToast(): Promise<void> {
        await expect(this.pimPageLocators.toastMessage()).toBeVisible({ timeout: 15000 });
        // Wait for toast to disappear before proceeding to avoid blocking other elements
        await expect(this.pimPageLocators.toastMessage()).toBeHidden({ timeout: 10000 });
    }

    public async navigateToEmployeeList(): Promise<void> {
        await this.pimPageLocators.employeeListTab().click();
    }

    public async searchByEmployeeName(fullName: string): Promise<void> {
        await this.pimPageLocators.employeeNameSearchInput().fill(fullName);
        await this.pimPageLocators.autocompleteList().waitFor({ state: 'visible' });
        await this.pimPageLocators.dropdownOptions().first().click();
        await this.clickSearch();
    }

    public async verifyEmployeeInResults(fullName: string): Promise<void> {
        // Check that at least one row contains the first/last name
        const count = await this.pimPageLocators.tableRecords().count();
        expect(count).toBeGreaterThan(0);
        
        // Usually, the first and last names are in column 3 and 4
        const firstRecord = this.pimPageLocators.tableRecords().first();
        await expect(firstRecord).toContainText(fullName.split(' ')[0]); // Check First Name
        await expect(firstRecord).toContainText(fullName.split(' ')[2] || fullName.split(' ')[1]); // Check Last Name
    }

    public async deleteEmployeeRecord(): Promise<void> {
        await this.pimPageLocators.deleteIcon().first().click();
    }

    public async confirmDeletion(): Promise<void> {
        await this.pimPageLocators.confirmDeleteButton().click();
    }

    public async verifyNoRecordsFound(): Promise<void> {
        await expect(this.pimPageLocators.noRecordsFoundText()).toBeVisible();
    }

    public async scrapeEmployeeDataFromGrid(): Promise<any[]> {
        const employeeData = [];
        // Wait for records to be present before scraping
        await expect(this.pimPageLocators.recordsFoundText()).toBeVisible({ timeout: 60000 });
        const rows = await this.pimPageLocators.tableRecords().all();

        for (const row of rows) {
            const id = await row.locator(getResource('employeeIdCell').selectorValue).textContent();
            // Note: The PIM table combines First and Middle name in one cell
            const firstNameAndMiddle = await row.locator(getResource('employeeFirstNameCell').selectorValue).textContent();
            const lastName = await row.locator(getResource('employeeLastNameCell').selectorValue).textContent();

            employeeData.push({
                'ID': id?.trim(),
                'FirstNameAndMiddle': firstNameAndMiddle?.trim(),
                'LastName': lastName?.trim()
            });
        }
        console.log(`  -> Scraped ${employeeData.length} records from the grid.`);
        return employeeData;
    }
}