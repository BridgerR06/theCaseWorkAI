// Logs in once per spec.
// Includes the reload fix for the white screen that sometimes shows after login.

import Login from './LoginPage.js';
import { LOGIN as S } from './Selectors.js';
import { watchDialogs } from './Helpers.js';

export async function login() {
    watchDialogs();
    // In a narrow window the site switches to a compact layout that hides the top bar logo.
    await browser.maximizeWindow();
    await Login.openCaseWork();
    await Login.loginBridgersUser();
    const logo = $(S.appLogo);
    try {
        await logo.waitForDisplayed({ timeout: 5000 });
    } catch {
        await browser.refresh();
        await logo.waitForDisplayed();
    }
}
