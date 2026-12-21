// Retained Date, Retained By, Contacts, Type and Status (New Case pop up).

import { NewCasePage } from './NewCasePage.js';
import { NEW_CASE as S, COMMON as C } from './Selectors.js';
import { optionText } from './Helpers.js';

class NewCaseDetailsPage extends NewCasePage {
    get calendarToday() { return $(C.calendarToday); }
    get contactsCard() { return $(S.contactsCard); }
    get contactItems() { return $$(S.contactItems); }
    get addContact() { return $(S.addContact); }
    get contactSlider() { return $(S.contactSlider); }
    get contactName() { return $(S.contactName); }
    get contactCreate() { return $(S.contactCreate); }
    get options() { return $$(C.options); }

    /** Opens a dropdown and returns the text of every option in it. */
    async listOptions(dropdown) {
        await dropdown.click();
        await this.options[0].waitForDisplayed();
        const texts = await this.options.map((o) => optionText(o));
        // Click the dropdown again to close it: Escape could close the whole pop up.
        await dropdown.click();
        await this.options[0].waitForDisplayed({ reverse: true });
        return texts.map((t) => t.trim());
    }

    /** Adds a contact to the selected client through the Contacts card. */
    async addNewContact(name) {
        await this.addContact.click();
        await this.contactSlider.waitForExist(); // the switch itself is see-through, so never "displayed"
        await this.contactSlider.click();
        await this.contactName.click();
        await this.contactName.setValue(name);
        await this.contactCreate.click();
    }

    /** Names of the contacts showing in the Contacts card. */
    async contactNames() {
        return this.contactItems.map((c) => c.getText());
    }
}

export default new NewCaseDetailsPage();
