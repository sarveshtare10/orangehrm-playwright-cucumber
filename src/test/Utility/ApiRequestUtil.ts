import { APIRequestContext, APIResponse } from "@playwright/test";

export class ApiRequestUtil {
    public static async postLogin(request: APIRequestContext, url: string, token: string, username: string, password: string): Promise<APIResponse> {
        const response = await request.post(url, {
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
                'Referer': 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'
            },
            form: {
                _token: token,
                username: username,
                password: password
            }
        });

        return response;
    }
}