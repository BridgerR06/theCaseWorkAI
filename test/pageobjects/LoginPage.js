// Login page for CaseWork. The address comes from BASE_URL, and the login comes from
// CASEWORK_EMAIL and CASEWORK_PASSWORD, so no credentials live in the repo.

import { LOGIN as S } from './Selectors.js';

class LoginPage {
    get email() { return $(S.email); }
    get password() { return $(S.password); }
    get submit() { return $(S.submit); }

    async openCaseWork() {
        if (!browser.options.baseUrl) {
            throw new Error('Set BASE_URL to the CaseWork address before running the tests.');
        }
        await browser.url(S.path);
    }

    async loginBridgersUser() {
        const { CASEWORK_EMAIL: email, CASEWORK_PASSWORD: password } = process.env;
        if (!email || !password) {
            throw new Error('Set CASEWORK_EMAIL and CASEWORK_PASSWORD before running the tests.');
        }
        await this.email.setValue(email);
        await this.password.setValue(password);
        await this.submit.click();
    }
}

export default new LoginPage();
