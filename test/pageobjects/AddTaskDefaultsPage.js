// Default state and required fields (Add Task pop up).

import { AddTaskPage } from './AddTaskPage.js';

class AddTaskDefaultsPage extends AddTaskPage {
    /** The three required fields, their error elements and messages. */
    get requiredFields() {
        return [
            { name: 'Task Title', error: this.titleError, message: 'Task title is a required field.' },
            { name: 'Description', error: this.descriptionError, message: 'Description is a required field.' },
            { name: 'Case', error: this.caseError, message: 'Case is a required field' },
        ];
    }

    /** True when the field's border is red (has an error class or aria-invalid). */
    async hasRedBorder(field) {
        const invalid = await field.getAttribute('aria-invalid');
        const cls = (await field.getAttribute('class')) || '';
        return invalid === 'true' || /error|invalid/i.test(cls);
    }

    /** True when the tab is the selected one. */
    async isSelectedTab(tab) {
        return (await tab.getAttribute('aria-selected')) === 'true';
    }
}

export default new AddTaskDefaultsPage();
