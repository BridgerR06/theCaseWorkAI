// Base page object for the Add Task pop up.
// Every Add Task page object extends this.

import { ADD_TASK as S, COMMON as C } from './Selectors.js';
import { optionText } from './Helpers.js';
import Cases from './NewCasePage.js';

export class AddTaskPage {
    get openButton() { return $(S.openButton); }
    get window() { return $(S.window); }
    get header() { return $(S.header); }
    get title() { return $(S.title); }
    get titleError() { return $(S.titleError); }
    get assignedTo() { return $(S.assignedTo); }
    get billable() { return $(S.billable); }
    get billableLabel() { return $(S.billableLabel); }
    get tabDetails() { return $(S.tabDetails); }
    get tabDiscussion() { return $(S.tabDiscussion); }
    get tabDocuments() { return $(S.tabDocuments); }
    get description() { return $(S.description); }
    get descriptionCount() { return $(S.descriptionCount); }
    get descriptionError() { return $(S.descriptionError); }
    get results() { return $(S.results); }
    get resultsCount() { return $(S.resultsCount); }
    get dueBy() { return $(S.dueBy); }
    get dueByIcon() { return $(S.dueByIcon); }
    get category() { return $(S.category); }
    get estimatedHours() { return $(S.estimatedHours); }
    get caseSelect() { return $(S.caseSelect); }
    get caseError() { return $(S.caseError); }
    get saveBtn() { return $(S.saveBtn); }
    get closeBtn() { return $(S.closeBtn); }

    /** Goes to the home page and opens the Add Task window. */
    async open() {
        await browser.url(S.homePath);
        await this.openButton.waitForClickable();
        await this.openButton.click();
        await this.window.waitForDisplayed();
    }

    async pick(dropdown, text) {
        await dropdown.click();
        const opt = $(C.option(text));
        await opt.waitForDisplayed();
        await opt.click();
    }

    async pickFirst(dropdown) {
        await dropdown.click();
        const opt = $$(C.options)[0];
        await opt.waitForDisplayed();
        const text = await optionText(await opt);
        await opt.click();
        return text;
    }

    /** Fills Task Title, Description and Case. */
    async fillRequired(title, description = 'Auto description', caseName) {
        await this.title.setValue(title);
        await this.description.setValue(description);
        if (caseName) await this.pick(this.caseSelect, caseName);
        else await this.pickFirst(this.caseSelect);
    }

    /** Clicks Save and waits for the window to close. */
    async save() {
        await this.saveBtn.waitForClickable();
        await this.saveBtn.click();
        await this.window.waitForDisplayed({ reverse: true });
    }

    /** Opens a saved task by its title from its case's Tasks tab. */
    async openTask(title, caseName) {
        await Cases.openCase(caseName);
        await Cases.openCaseTab('caseTasks');
        await $(S.taskRow(title)).moveTo(); // the row's buttons only show under the mouse
        await $(S.editTask(title)).click();
        await this.title.waitForDisplayed();
    }
}

export default new AddTaskPage();
