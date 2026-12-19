// Text limits and inputs (Add Task pop up).

import { AddTaskPage } from './AddTaskPage.js';
import { clearField } from './Helpers.js';

class AddTaskTextFieldsPage extends AddTaskPage {
    get limitedFields() {
        return [
            { name: 'Description', field: this.description, counter: this.descriptionCount, max: 500 },
            { name: 'Results', field: this.results, counter: this.resultsCount, max: 800 },
        ];
    }

    async replaceText(field, text) {
        await clearField(field);
        await field.addValue(text);
    }
}

export default new AddTaskTextFieldsPage();
