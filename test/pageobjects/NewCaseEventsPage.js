// Events card and the Add Event form (New Case pop up).

import { NewCasePage } from './NewCasePage.js';
import { NEW_CASE as S, COMMON as C } from './Selectors.js';

class NewCaseEventsPage extends NewCasePage {
    get noEvents() { return $(S.noEvents); }
    get addEvent() { return $(S.addEvent); }
    get eventForm() { return $(S.eventForm); }
    get eventTitle() { return $(S.eventTitle); }
    get eventStart() { return $(S.eventStart); }
    get eventEnd() { return $(S.eventEnd); }
    get eventUser() { return $(S.eventUser); }
    get otherInputs() { return $$(S.eventOtherInputs); }
    get eventBillable() { return $(S.eventBillable); }
    get checkboxes() { return $$(S.eventCheckboxes); }
    get discussion() { return $(S.eventDiscussion); }
    get comment() { return $(S.eventComment); }
    get eventSave() { return $(S.eventSave); }
    get eventErrors() { return $$(S.eventErrors); }
    get eventItems() { return $$(S.eventItems); }

    /** Picks a day in an open date picker. Moves to next month first if `nextMonth` is true. */
    async pickDay(field, day, nextMonth = false) {
        await field.click();
        if (nextMonth) await $(C.calendarNext).click();
        await $(C.calendarDay(day)).click();
    }

    /** Types into every remaining text input in the event form. */
    async fillOtherInputs(text = 'Auto text') {
        for (const input of await this.otherInputs) {
            await input.click();
            await input.setValue(text);
        }
    }

    /** Clicks every checkbox other than Billable. Returns how many were clicked. */
    async checkAllBoxes() {
        const boxes = await this.checkboxes;
        for (const box of boxes) await box.click();
        return boxes.length;
    }

    /** A saved event's row on the case's Events tab. */
    eventRow(title) { return $(S.eventRow(title)); }

    /** Deletes a saved event from the case's Events tab and answers Yes to "Are you sure?". */
    async deleteEvent(title) {
        await $(S.eventRow(title)).moveTo(); // the row's buttons only show under the mouse
        await $(S.deleteEvent(title)).click();
        await $(C.confirmYes).click();
        await $(C.confirmYes).waitForDisplayed({ reverse: true });
    }
}

export default new NewCaseEventsPage();
