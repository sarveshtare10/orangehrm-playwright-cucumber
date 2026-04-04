import { Page } from "@playwright/test";
import * as loginViaApiLocators from "../resources/LoginViaApiPageLocators.json";

export class LoginViaApiPage {
    private page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    public async getCsrfToken(): Promise<string> {
        await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
        const tokenLocator = this.page.locator(loginViaApiLocators.tokenInput);
        await tokenLocator.waitFor({ state: 'attached' });
        return await tokenLocator.inputValue();
    }
}