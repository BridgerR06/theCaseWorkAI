// Base page object for the New Case pop up.
// Every New Case page object extends this, so opening the window,
// picking options and creating a case work the same in every test.

import { NEW_CASE as S, COMMON as C } from './Selectors.js';
import { optionText } from './Helpers.js';

export class NewCasePage {
    get openButton() { return $(S.openButton); }
    get window() { return $(S.window); }
    get title() { return $(S.title); }
    get applyTemplate() { return $(S.applyTemplate); }
    get createBtn() { return $(S.createBtn); }
    get cancelBtn() { return $(S.cancelBtn); }

    get caseName() { return $(S.caseName); }
    get retainedDate() { return $(S.retainedDate); }
    get retainedDateIcon() { return $(S.retainedDateIcon); }
    get type() { return $(S.type); }
    get status() { return $(S.status); }
    get retainedBy() { return $(S.retainedBy); }
    get description() { return $(S.description); }
    get descriptionCount() { return $(S.descriptionCount); }
    get overview() { return $(S.overview); }
    get overviewCount() { return $(S.overviewCount); }

    /** Goes to the Cases page and opens the New Case window. */
    async open() {
        await browser.url(S.casesPagePath);
        await this.openButton.waitForClickable();
        await this.openButton.click();
        await this.window.waitForDisplayed();
    }

    /** Opens a dropdown and clicks the option with this text. */
    async pick(dropdown, text) {
        await dropdown.click();
        const opt = $(C.option(text));
        await opt.waitForDisplayed();
        await opt.click();
    }

    /** Opens a dropdown and clicks its first option. Returns the option's text. */
    async pickFirst(dropdown) {
        await dropdown.click();
        const opt = $$(C.options)[0];
        await opt.waitForDisplayed();
        const text = await optionText(await opt);
        await opt.click();
        return text;
    }

    /** Picks today in Retained Date with the calendar. */
    async pickToday() {
        await this.retainedDateIcon.click();
        await $(C.calendarToday).click();
    }

    /** Fills Case Name, Retained Date (today) and Retained By. */
    async fillRequired(name, client) {
        await this.caseName.setValue(name);
        await this.pickToday();
        if (client) await this.pick(this.retainedBy, client);
        else await this.pickFirst(this.retainedBy);
    }

    /** Clicks Create and waits for the window to close. */
    async create() {
        await this.createBtn.waitForClickable();
        await this.createBtn.click();
        await this.window.waitForDisplayed({ reverse: true });
    }

    /** Finds a case in the case list by name and opens it. */
    async openCase(name) {
        await browser.url(S.casesPagePath);
        const search = $(S.caseListSearch);
        if (await search.isExisting()) await search.setValue(name);
        const row = $(S.caseRow(name));
        await row.waitForDisplayed();
        await row.click();
    }
}

export default new NewCasePage();
