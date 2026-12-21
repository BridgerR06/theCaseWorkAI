// Saving and closing (Add Task pop up).

import { AddTaskPage } from './AddTaskPage.js';
import { ADD_TASK as S, COMMON as C } from './Selectors.js';
import Cases from './NewCasePage.js';

class AddTaskSavePage extends AddTaskPage {
    get successToast() { return $(C.successToast); }
    get errorToast() { return $(C.errorToast); }

    /** Fills every field in the Add Task window. */
    async fillEverything({ title, user, caseName }) {
        await this.title.setValue(title);
        if (user) await this.pick(this.assignedTo, user);
        await this.description.setValue('Auto description');
        await this.results.setValue('Auto results');
        await this.dueByIcon.click();
        await $(C.calendarToday).click(); // TODO: today + 7 once the picker's selectors are known
        await this.category.setValue('Research');
        await this.estimatedHours.setValue('3');
        if (caseName) await this.pick(this.caseSelect, caseName);
        else await this.pickFirst(this.caseSelect);
        if (!(await this.billable.isSelected())) await this.billable.click();
    }

    /** Closes the window and answers Yes to "Discard changes?". */
    async closeAndDiscard() {
        await this.closeBtn.click();
        await $(C.discardConfirm).click();
        await this.window.waitForDisplayed({ reverse: true });
    }

    /** How many tasks on this case have this title. */
    async countTasks(title, caseName) {
        await Cases.openCase(caseName);
        await Cases.openCaseTab('caseTasks');
        await browser.pause(3000); // the list looks empty until it has loaded
        return (await $$(S.taskRow(title))).length;
    }
}

export default new AddTaskSavePage();
