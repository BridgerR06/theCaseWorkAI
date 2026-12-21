// Required fields, creating and saving a case (New Case pop up).

import { NewCasePage } from './NewCasePage.js';
import { NEW_CASE as S, COMMON as C } from './Selectors.js';
import { clearField } from './Helpers.js';

class NewCaseCreatePage extends NewCasePage {
    get caseNameError() { return $(S.caseNameError); }
    get retainedDateClear() { return $(S.retainedDateClear); }
    get retainedByClear() { return $(S.retainedByClear); }
    get estimatedHours() { return $(S.estimatedHours); }
    get noteText() { return $(S.noteText); }
    get addNote() { return $(S.addNote); }
    get assignCase() { return $(S.assignCase); }
    get userPickerConfirm() { return $(S.userPickerConfirm); }
    get successToast() { return $(C.successToast); }
    get errorToast() { return $(C.errorToast); }

    /** Clears Retained Date. Returns false if it can't be cleared (the field ignores typing). */
    async clearRetainedDate() {
        if (await this.retainedDateClear.isExisting()) await this.retainedDateClear.click();
        else {
            await clearField(this.retainedDate);
            await browser.keys('Escape'); // clicking the field opens the calendar
        }
        return (await this.retainedDate.getValue()) === '';
    }

    /** Clears Retained By if it has a clear button. Returns false if it can't be cleared. */
    async clearRetainedBy() {
        // The button can be in the page but hidden, so check that it shows.
        if (!(await this.retainedByClear.isDisplayed())) return false;
        await this.retainedByClear.click();
        return true;
    }

    /** Fills every optional field except the three required ones. */
    async fillOptionalOnly() {
        await this.pickFirst(this.type);
        await this.pickFirst(this.status);
        await this.description.setValue('Auto description');
        await this.overview.setValue('Auto overview');
        await this.estimatedHours.setValue('5');
    }

    /** Fills every Case Info field. Returns the type and status picked. */
    async fillEveryField(name, client) {
        await this.caseName.setValue(name);
        await this.pickToday();
        const type = await this.pickFirst(this.type);
        const status = await this.pickFirst(this.status);
        await this.pick(this.retainedBy, client);
        await this.estimatedHours.setValue('12');
        await this.description.setValue('Auto description');
        await this.overview.setValue('Auto overview');
        return { type, status };
    }

    /** Assigns one user by name. */
    async assignUser(name) {
        await this.assignCase.click();
        await $(S.pickerPerson(name)).click();
        await this.userPickerConfirm.click();
    }

    async addANote(text) {
        await this.noteText.setValue(text);
        await this.addNote.click();
    }

    /** Reads a client's active case count from the Clients page. */
    async activeCaseCount(client) {
        await browser.url(S.clientsPagePath);
        const row = $(S.clientRow(client));
        await row.waitForDisplayed();
        return Number(await row.$(S.clientActiveCases).getText());
    }

    /** How many cases in the case list have this name. */
    async countCases(name) {
        await browser.url(S.casesPagePath);
        const search = $(S.caseListSearch);
        if (await search.isExisting()) await search.setValue(name);
        await browser.pause(1000); // let the list filter
        return (await $$(S.caseRow(name))).length;
    }
}

export default new NewCaseCreatePage();
