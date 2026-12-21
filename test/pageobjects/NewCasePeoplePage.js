// Assigned To and Affiliated Parties (New Case pop up).

import { NewCasePage } from './NewCasePage.js';
import { NEW_CASE as S, COMMON as C } from './Selectors.js';

class NewCasePeoplePage extends NewCasePage {
    get assignCase() { return $(S.assignCase); }
    get userPicker() { return $(S.userPicker); }
    get userPickerConfirm() { return $(S.userPickerConfirm); }
    get userPickerClose() { return $(S.userPickerClose); }
    get assignedUsers() { return $$(S.assignedUsers); }

    get addAffiliated() { return $(S.addAffiliated); }
    get partySave() { return $(S.partySave); }
    get partyCancel() { return $(S.partyCancel); }
    get parties() { return $$(S.parties); }

    /** Assigns one user by name. */
    async assignUser(name) {
        await this.assignCase.click();
        await this.userPicker.waitForDisplayed();
        await $(S.pickerPerson(name)).click();
        await this.userPickerConfirm.click();
        await this.userPicker.waitForDisplayed({ reverse: true });
    }

    async removeUser(name) { await $(S.removeAssigned(name)).click(); }

    async assignedNames() { return this.assignedUsers.map((u) => u.getText()); }

    /** Names offered in the open user or party picker. People already added are left out. */
    async pickerNames() {
        await $$(S.pickerNames)[0].waitForDisplayed();
        return $$(S.pickerNames).map((n) => n.getText());
    }

    /** Adds an existing client or 3rd party as an affiliated party. */
    async addParty(name) {
        await this.addAffiliated.click();
        await $(S.pickerPerson(name)).click();
        await this.partySave.click();
        await this.partySave.waitForDisplayed({ reverse: true });
    }

    /** Removes a party and answers Yes to "Are you sure?". */
    async removeParty(name) {
        await $(S.removeParty(name)).click();
        await $(C.confirmYes).click();
        await $(C.confirmYes).waitForDisplayed({ reverse: true });
    }

    async partyNames() { return $$(S.partyAvatars).map((a) => a.getAttribute('aria-label')); }
}

export default new NewCasePeoplePage();
