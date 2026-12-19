// Case Name, Description, Overview and Note text fields (New Case pop up).

import { NewCasePage } from './NewCasePage.js';
import { NEW_CASE as S } from './Selectors.js';
import { clearField } from './Helpers.js';

class NewCaseTextFieldsPage extends NewCasePage {
    get noteText() { return $(S.noteText); }
    get noteCount() { return $(S.noteCount); }
    get caseNameError() { return $(`${S.caseName} ~ .field-error`); } // TODO: Case Name error message

    /** The three limited boxes, with their counters and limits. */
    get limitedFields() {
        return [
            { name: 'Description', field: this.description, counter: this.descriptionCount, max: 200 },
            { name: 'Overview', field: this.overview, counter: this.overviewCount, max: 2000 },
            { name: 'Note', field: this.noteText, counter: this.noteCount, max: 2000 },
        ];
    }

    /** Clears a box and types new text into it. */
    async replaceText(field, text) {
        await clearField(field);
        await field.addValue(text);
    }
}

export default new NewCaseTextFieldsPage();
