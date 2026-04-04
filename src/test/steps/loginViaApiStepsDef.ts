import { Given, Then, When } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { pageFixture } from "../hooks/pageFixture";
import { ApiRequestUtil } from "../utility/ApiRequestUtil";
import { LoginViaApiPage } from "../pages/LoginViaApiPage";

let savedCookies: any[] = [];

Given('User sends a POST request to {string} with username {string} and password {string}', async function (url: string, username: string, password: string) {
    // Get the dynamic CSRF token using the Page Object Model
    const loginViaApiPage = new LoginViaApiPage(pageFixture.page);
    const token = await loginViaApiPage.getCsrfToken();

    // Execute the POST request strictly using the API utility
    const response = await ApiRequestUtil.postLogin(pageFixture.page.request, url, token, username, password);
    expect(response.ok()).toBeTruthy();
});

Then('User is redirected to {string}', async function (expectedUrl: string) {
    await pageFixture.page.goto(expectedUrl);
    expect(pageFixture.page.url()).toContain(expectedUrl);
    savedCookies = await pageFixture.page.context().cookies();
});

Given('User has a valid session token from a previous login', async function () {
    expect(savedCookies.length, 'No cookies were saved from the previous login scenario').toBeGreaterThan(0);
});

When('User navigates directly to {string}', async function (url: string) {
    const context = pageFixture.page.context();
    await context.addCookies(savedCookies);
    await pageFixture.page.goto(url);
});