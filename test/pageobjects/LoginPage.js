// Login page for CaseWork. The address comes from BASE_URL, and the login comes from
// TEST_USERNAME and TEST_PASSWORD, all set in .env (git-ignored), so no credentials live in the repo.

import { LOGIN as S } from './Selectors.js';

class LoginPage {
    get username() { return $(S.username); }
    get password() { return $(S.password); }
    get submit() { return $(S.submit); }

    async openCaseWork() {
        if (!browser.options.baseUrl) {
            throw new Error('Set BASE_URL in .env to the CaseWork address before running the tests.');
        }
        await browser.url(S.path);
    }

    async loginBridgersUser() {
        const { TEST_USERNAME: username, TEST_PASSWORD: password } = process.env;
        if (!username || !password) {
            throw new Error('Set TEST_USERNAME and TEST_PASSWORD in .env before running the tests.');
        }
        await this.username.setValue(username);
        await this.password.setValue(password);
        await this.submit.click();
    }
}

export default new LoginPage();
