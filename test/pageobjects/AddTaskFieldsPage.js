// Assigned To, Due By, Estimated Hours, Case and Billable (Add Task pop up).

import { AddTaskPage } from './AddTaskPage.js';
import { COMMON as C } from './Selectors.js';
import { clearField, optionText } from './Helpers.js';

class AddTaskFieldsPage extends AddTaskPage {
    get options() { return $$(C.options); }

    async listOptions(dropdown) {
        await dropdown.click();
        await this.options[0].waitForDisplayed();
        const texts = await this.options.map((o) => optionText(o));
        // Click the dropdown again to close it: Escape could close the whole pop up.
        await dropdown.click();
        await this.options[0].waitForDisplayed({ reverse: true });
        return texts.map((t) => t.trim());
    }

    /** Clears Due By, types a date, presses Tab and returns what the field kept. */
    async tryDate(value) {
        await clearField(this.dueBy);
        await this.dueBy.addValue(value);
        await browser.keys('Tab');
        return this.dueBy.getValue();
    }

    async tryHours(value) {
        await clearField(this.estimatedHours);
        if (value) await this.estimatedHours.addValue(value);
        await browser.keys('Tab');
        return this.estimatedHours.getValue();
    }

    /** Picks day 15 of next month with the Due By calendar. */
    async pick15thNextMonth() {
        await this.dueByIcon.click();
        await $(C.calendarNext).click();
        await $(C.calendarDay(15)).click();
    }

    async isBillableChecked() { return this.billable.isSelected(); }
}

export default new AddTaskFieldsPage();
